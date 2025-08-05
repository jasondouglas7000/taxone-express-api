import jwt from 'jsonwebtoken';

const secret = 'WE';

const tokenValidator = (req, res, next) => {
    console.log("in tokenValidator - req.url:" + req.url);
    if (req.url.indexOf("authenticate") != -1){
        next();
        return;
    }
    let authorization = req.get('Authorization');
    if (authorization != null){
        authorization = authorization.substring(7);
        let valid = false;
        try {
            valid = jwt.verify(authorization, secret);        
        }catch(err){
            res.status(401);
            res.send(null);
            return;
        }
        if (valid){
            next();
        }else{
            res.status(401);
            res.send(null);
        }
    }else{
        res.status(401);
        res.send(null);
    }
};

export default tokenValidator;