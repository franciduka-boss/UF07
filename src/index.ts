let titolo: string = "titolo dell'app";
let punteggio: number = 23;
let completo: boolean = true;

let nomi: string[] = ["Franci", "Simone"];

let boh:any = 23;

boh.map((item:any) => console.log(item));

let nonNeHoIdea:unknown = 23;

if (Array.isArray(nonNeHoIdea)){
    nonNeHoIdea.map(
        (item) => console.log(item)
    );
}

type Categorie = "TUTTI" | "IMMAGINI" | "SOLO TESTO" | "JPG";

let filtro: Categorie = "JPG";

function somma(a:number, b:number): number{
    return a+b;
}

function concat(a:string, b:string){
    return a + b;
}

somma(NaN, 23);

type RazzaGatto = "SIAMESE" | "SFYNX" | "ARANCIONE";

interface Gatto {
    nome: string;
    pelo: string;
    razza?: RazzaGatto;
    tag: string[]
}

type ForseUnGatto = Partial<Gatto>;

const gatto: Gatto = {
    nome: "Pino",
    pelo: "Lungo",
    // razza: "ARANCIONE",
    tag: ["gatto", "arancione"],
}


// type CATEGORIE = string | number | Array<string>;
//
// let variabile: CATEGORIE = "";
// variabile = 34;
// variabile = [""];

// variabile = () => {}
// variabile

// nonNeHoIdea.map(item => item);

// nonNeHoIdea = "";

// type <nome> = <valore>
// let <nome>:<type> = <valore>
