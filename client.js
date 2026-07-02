async function login(name , code) {
    try{
        const response = await fetch("http://localhost:3000/login",{
            method: "POST",
            headers:{
                'Content-Type' : 'application/json'
            },
    
            body: JSON.stringify({
                username : name,
                password:  code
            })
        })

        if (!response.ok) {
            throw new Error(`Erreur ${response.status}`);
        }

    
        const data = await response.json()

        return data;

    }catch(err){console.log(err.message)}

}

async function getProfile(token) {
    const response = await fetch('http://localhost:3000/profile', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    if(!response.ok){
        throw new Error(`Erreur ${response.status}`)
    }

    const user = await response.json()

    return user;

}

async function print(){
    try{
        const log =  await login("sarah", "abcdef");
    
        const user = await getProfile(log.token);
    
        console.log(`Welcome Back ${user.username}, role: ${user.role}, on your board 👌`)

    } catch(err){
        console.error(err)
    }    
}

print()
