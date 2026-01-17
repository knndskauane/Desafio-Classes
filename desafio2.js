class heroi {
    constructor(nome,idade,tipo, adversario){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
        this.adversario = adversario;
    }

    atacar (){
        let ataque; 

        switch (this.tipo.toLowerCase()){
            case "mago":
            ataque = "Magia";
            break
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "nenhum ataque";

        }
        console.log (`O ${this.nome} atacou seu adversario ${this.adversario} usando ${ataque}`);
    }
}

let heroi1 = new heroi ("Alvo Dumbledore", 115, "mago", "Voldemort");
let heroi2 = new heroi ("Mestre Shifu", 80, "monge", "Tai Lug");
let heroi3 = new heroi ("Po", 25, "guerreiro", "Tai Lug");
let heroi4 = new heroi ("Jackie Chan", 70, "ninja", "Shendu");

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();