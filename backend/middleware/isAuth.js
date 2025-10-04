
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isAuth = async (req, res, next) => {
    try {
        // Vérifier la présence du token
        const token = req.headers["authorization"];
        if (!token) {
            return res.status(401).json({ errors: [{ msg: 'Token manquant ou format invalide' }] });
        }

        // Vérifier et décoder le token
        const decode = jwt.decode(token, process.env.SECRET_KEY);
        
        // Trouver l'utilisateur
        const foundUser = await User.findOne({_id:decode.id});
        if (!foundUser) {
            return res.status(404).json({ errors: [{ msg: 'Utilisateur introuvable' }] });
        }

        // Ajouter l'utilisateur à la requête
        req.user = foundUser;
        next();

    } catch (error) {
        //console.error("Middleware auth error:", error);
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ errors: [{ msg: 'Token invalide' }] });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ errors: [{ msg: 'Token expiré' }] });
        }
        
        res.status(500).json({ errors: [{ msg: 'Erreur d\'authentification' }] });
    }
};

module.exports = isAuth;
/*Noooo
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isAuth = async (req, res, next) => {
    try {
        // Vérifier la présence du token
        const token = req.headers["authorization"];
        if (!token) {
            return res.status(401).json({ errors: [{ msg: 'Token manquant ou format invalide' }] });
        }

        // 🟢 CORRECTION: Utiliser jwt.verify() au lieu de jwt.decode()
        // jwt.decode() ne vérifie pas la signature, jwt.verify() la vérifie
        const decode = jwt.verify(token, process.env.SECRET_KEY);
        
        // Trouver l'utilisateur
        const foundUser = await User.findOne({_id: decode.id});
        if (!foundUser) {
            return res.status(404).json({ errors: [{ msg: 'Utilisateur introuvable' }] });
        }

        // Ajouter l'utilisateur à la requête
        req.user = foundUser;
        next();

    } catch (error) {
        console.error("Middleware auth error:", error);
        
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ errors: [{ msg: 'Token invalide' }] });
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ errors: [{ msg: 'Token expiré' }] });
        }
        
        res.status(500).json({ errors: [{ msg: 'Erreur d\'authentification' }] });
    }
};

module.exports = isAuth;*/