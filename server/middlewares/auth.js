// import jwt from 'jsonwebtoken'

// const userAuth = async (req, res, next) => {
//     const { token } = req.headers;

//     if (!token) {
//         return res.json({ success: false, message: 'Not Authorized. Login Again' });
//     }

//     try {
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        
//         if (tokenDecode.id) {
//             req.body.userId = tokenDecode.id;
//         } else {
//             return res.json({ success: false, message: 'Not Authorized. Login Again' });
//         }
//         next(); 

//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// export default userAuth;


import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'

// Middleware
export const userAuth = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.json({ success: false, message: 'Not Authorized. Login Again' });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if (tokenDecode.id) {
            req.body = req.body || {};   
            req.body.userId = tokenDecode.id;
            next();
        } else {
            return res.json({ success: false, message: 'Not Authorized. Login Again' });
        }

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export default userAuth;