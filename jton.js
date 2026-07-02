const db = {
    users: [
        {
            id: 1,
            username: "nasser",
            password: "123456",
            role: "admin"
        },
        {
            id: 2,
            username: "sarah",
            password: "abcdef",
            role: "user"
        }
    ],

    tokens: []
};

function login(req, res){
    res.setHeader('Content-Type','application/json');
    
    // if(req.method === "POST" && req.url === '/login'){
        // console.log("requete recue")

        res.statusCode = 200;

        let body = '';

        req.on("data", (chunk) => {
            body += chunk ;
        })

        req.on("end", () => {
            const data = JSON.parse(body)

            // console.log(data)
            
            const user = db.users.find( u => ((u.username === data.username) && (u.password === data.password)))

            if(!user){
                res.statusCode = 401;
                return res.end(JSON.stringify({
                    error : "Nom d'utilisateur ou mot de passe incorrect"
                }))
            }
            const token = {
                token : generateToken(user.username),
                userId : user.id
            };

            db.tokens.push(token);

            return res.end(JSON.stringify(token))
        })
    // } else {
    //     return res.end(JSON.stringify({
    //         error : "Nom d'utilisateur ou mot de passe incorrect"
    //     }))
    // }
}

function getProfile(req, res){
    // if(req.method === "GET" && req.url === "/profile"){
        res.statusCode = 200;

        const auth = req.headers.authorization;

        if (!auth) {
            res.statusCode = 401;
            return res.end(JSON.stringify({
                error: "Authorization header manquant"
            }));
        };

        if(auth.startsWith('Bearer')){
            const token = auth.replace('Bearer ',"");

            const currentUserToken = db.tokens.find( t => t.token === token);

            if(!currentUserToken){
                return res.end(JSON.stringify({
                            error : "401 Unauthorized"
                        }))
            }

            const currentUser = db.users.find( u => u.id ===currentUserToken.userId)

            const profile = {
                id: currentUser.id,
                username: currentUser.username,
                role: currentUser.role 
            }

            return res.end(JSON.stringify(profile))
        }
        //     else {
        //         return res.end(JSON.stringify({
        //             error : "401 Unauthorized"
        //         }))
        //     }
        // }
    } 

function generateToken(user){
    const chaine = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let token = `${user}-`
    for (let i = 0; i < 10; i++) {
        const element = chaine[Math.floor(Math.random() * chaine.length)];
        token += element
    }
    return token;
}

const http = require('http')

const server = http.createServer((req, res) => {

    if (req.method === "POST" && req.url === "/login"){
        return login(req, res)
    }
    if(req.method === "GET" && req.url === "/profile"){
        return getProfile(req, res)
    }
   
})

server.listen(3000, () => {
    console.log("Listening at port 3000...")
})


