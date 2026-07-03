function authenticate(req, res){
    // recuperons le header
    const auth = req.headers.authorization;

    if(!auth){
        return res.end(JSON.stringify({
            error : 'Unauthorizied'
        }))
    }

    if(!auth.startsWith("Bearer ")){
        return res.end(JSON.stringify({
            error: "Invalid tonken format"
        }))
    }

    const token = auth.replace("Bearer ", "");

    const currentUserToken = db.tokens.find(t => t.token === token);

    // token valide voici la suite du process
    const user = db.users.find( u => u.id === currentUserToken.userId);

    req.user = user;
}


// function miniExpress (middlewares, req, res){
//     let index = 0;

//     function next(){
//         const middleware = middlewares[index]
        
//         index ++;

//         if (middleware){
//             middleware(req,res, next)
//         }
//     }

//     next()
// }

// // Premiere appelle index= 0 puis execute la fonction next puis que elle est appelee
// // donct middleware = middlewares[0] === logger()
// // puis index = 1
// // on verifie que middleware exite et que nous ne somme pas a la fin du table par exemple
// // et on fait loggin(req, res, next)
// // donc le premier controle est ainsi appele puis execute 
// // Dans cet exemple on aura affichage de "LOGGER"
// // ensuite on fait next()
// // et c'est ou la maggie opere par ce que next c'est la meme fonction que nous avons appelle tout a l'heure
// // et donc auutomatiquement elle va modifier middleware = midlleware[1] car index etait deja a 1 === authentificate
// // puis incrementer index a 2 faire la meme verification d'existance de middleware puis appeler authentificate(req, res, next)
// // qui va afficher "AUTH" puis next 
// // meme process et afficher "PROFILE"
// // et finalement arreter l'enchainement automatique que la condition if sera faussee a la fin
// // effectivement il garde en memoire l'evolution du contenu de index
// // req et res sont toujours presents on les construits au fure et  mesure qu'on avance 
// // et finalement next en troisime parmetre de chaque middleware fait effectivement que on plus besoin d'appeller manuellement la donction miniexpress 
// // elle est faite automatiquement jusqu'au bout du tableau des middlewares

// const middlewares = [
//     logger,
//     authenticate,
//     getProfile
// ];

// logger() {
//     console.log("LOGGER");
//     next();
// }

// authenticate() {
//     console.log("AUTH");
//     next();
// }

// getProfile() {
//     console.log("PROFILE");
// }