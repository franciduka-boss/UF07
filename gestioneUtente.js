/**
 * Restituisce l'oggetto User caricato tramite ID
 * @param id Identificativo dell'utente
 * @return Promise<Object> Promise contenente l'oggetto User
 */
function loadUserProfileById(id){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0){
                resolve({
                    id: userID,
                    name: "Mario",
                    surname: "Rossi"
                });
            }else{
                reject(new Error("ID utente non valido"));
            }
        }, 5000);
    });
}

function checkIfIdExist(userID){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userID > 0) {
                resolve(userID);
            } else {
                reject(new Error("ID utente non valido"));
            }

        // if (userID > 0) resolve(true);
        // else reject(false);
        //
        // userID > 0 ? resolve(true) : reject(false);
        }, 2000);  
    });
}

async function showUserData(id){
    console.log("Caricamento in corso...");
    console.log("Ricerca utente con ID: ", id);
    try{
        const userID = await checkIfIdExist(id);
        const user = await loadUserProfileById(userID);
        console.log("Utente trovato: ", user);
    }catch (e){
        console.error("Impossibile recuperare l'utente: ", e.message);
    }finally {
        console.log("Procedura completata\n\n");
    }
}

showUserData(1); // RESOLVE
showUserData(-2) // REJECT


