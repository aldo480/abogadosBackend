const { PrismaClient } = require('../generated/prisma/client');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
// Email
const { recoverEmail } = require('../utils/gmail/recoverUser')

class Db {
    constructor() {
        this.prisma = new PrismaClient();
    }
    async authenticateUser(email, password) {
        const user = await this.prisma.user.findUnique({
            where: { email }
        });

    if (!user) {
        return {
            estado: "error",
            mensaje: "error en los datos"
        }
    };
    
    console.log('🔐 Usuario encontrado:', user);
    if (!user.isVerified) {
        return {
            estado: "error",
            mensaje: "usuario no verificado"
        }
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        return {
            estado: "error",
            mensaje: "error en los datos"
        }
    }

    const payload = {
    // Datos esenciales
    userId: user.id,
    email: user.email,
    role: user.role,
    // Datos opcionales útiles
    name: user.name,
    };

   const token = jwt.sign(
    payload,
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: '24h' }
    );

    return {
        estado: "exito",
        mensaje: "login exitoso",
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
            // ⚠️ NO incluir password ni datos sensibles
        }
    };
    } 
    async registerUser(name, email, password) {
    try {
        const findMail = await this.prisma.user.findUnique({
            where: { email }
        })
        if(findMail) return ;
        const hashedPassword = await bcrypt.hash(password, 10);
        const payload = {
            email: email,
            name: name,
            };

        const token = jwt.sign(
            payload,
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '1h' }
            );

        const newUser = await this.prisma.user.create({
                data: {
                    name,
                    email,
                    password: hashedPassword,
                    role: 'USER',
                    verifyToken: token
                }
        })
        return token;
    } catch(error) {
        return false;
    }
    } 
    async getAlllawyers() {
        return await this.prisma.user.findMany({ where: { role: 'LAWYER' } });
    }
    async getUserById(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId }
        });
    }
    async getUserBytoken(token) {
        try {
            const user = await this.prisma.user.findFirst({
            where: { verifyToken: token }
            });
            if (!user) return { estado: "error", message: "usuario no encontrado"}
            console.log(user)
        return { estado: "exito", message: "usuario encontrado"}
        } catch(err) {
            return { estado: "error", message: err}
        }
    }
    async verifyUserToken(token) {
        try {
            const user = await this.prisma.user.findFirst({ where: 
                { verifyToken: token,
                  isVerified: false
                 } 
            });
            if(user) {
               user.isVerified = true;
               await this.prisma.user.update({
                   where: { id: user.id },
                   data: { 
                    isVerified: true,
                    verifyToken: "" 
                }
               });
            console.log('Usuario verificado con éxito:', user);
            return {user: user,
            isValid: true};
            }
        } catch (error) {
            console.error('Error verifying user token:', error);
        }
        return {
            user: null,
         isValid: false,
         message: 'Token inválido o usuario ya verificado'
        };
    }
    async recorver(email) {
        try {
            const user = await this.prisma.user.findUnique({
                where: {
                    email: email,
                }
            })
            console.log(user);
            if (!user.isVerified) return {estado: "error", mensaje: "Usuario no Verificado"};
            const token = jwt.sign(
            user,
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '1h' }
            );
            await this.prisma.user.update({
                where: { email: email},
                data: { verifyToken: token}
            })
            await recoverEmail(user, token);
            return  {estado: "exito", mensaje: "mensaje enviado"};
        } catch {
            return  {estado: "error", mensaje: "Usuario no Encontrado"}
        }
    }
    async updateUser(password, token) {
        try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.prisma.user.findFirst({
            where: { verifyToken: token }
        });
        const updateUser = await this.prisma.user.update({
            where: { 
                id: user.id // ✅ Sin parseInt, asumiendo que token es string
            },
            data: {
                verifyToken: "",  // ✅ null para borrar
                password: hashedPassword  // ✅ Hashear la password antes si es necesario
            }
        });
        console.log('✅ Usuario actualizado:', updateUser);
        if(!updateUser) return { estado: "error", mensaje: "usuario no encontrado"}
        return { estado: "exito", mensaje: "contraseña cambiada con exito", user: updateUser}
        } catch(err) {
            console.log(err)
            return { estado: "error", mensaje: "error del servisor"}
        }
    }
}
const db = new Db();
module.exports = { db };