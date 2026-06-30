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

    tokens : []
}

function generateToken (name){
    const carateres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let token = '';
    for (let i = 0; i < 10; i++) {
        token += carateres.charAt(Math.floor(Math.random() * carateres.length));
    }
    return name+'-'+token
}


function login(username, password){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const currentUser = db.users.find(u => u.username === username)
            if(!currentUser){
                return reject("Le nom d'utiilisateur ou le mot de passe n'est pas correct")
            }
            if (password === currentUser.password){
                const jeton = {
                    token: generateToken(currentUser.username),
                    userId: currentUser.id
                }

                db.tokens.push(jeton)
                resolve(jeton)
            } else{
                reject("Le nom d'utiilisateur ou le mot de passe n'est pas correct")
            }
        }, 2000);
    })
}

function getProfile(token){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const currentToken = db.tokens.find(t => t.token === token);
            if(currentToken){
                const user = db.users.find(u => u.id === currentToken.userId)
                resolve(user)
            } else{
                reject('Access Deny')
            }
        }, 2000);
    })
}

function getProfile2(header){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const currentToken = header.Authorization
            if(!currentToken.includes('Bearer')){
                return reject('Acces Deny')    
            }

            const token = currentToken.replace('Bearer ', '')

            const currentJeton = db.tokens.find( t => t.token === token)

            if(!currentJeton){
                return reject('Access Deny')
            }

            const user = db.users.find( u => u.id === currentJeton.userId)

            resolve(user)

        }, 2000);
    })
}

async function afficherUser() {
    try {
        
        const response = await login('sarah', 'abcdef')
        
        const header = {
            Authorization: `Bearer ${response.token}`
        }

        const profile = await getProfile2(header)

        console.log(`userName : ${profile.username}`)

    } catch (error) {
        console.log(error.message)
    }
}

afficherUser()

