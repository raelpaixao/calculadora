function Calculadora() {
    display = document.querySelector('.display');
    
    this.inicia = () => {
        this.cliqueBotoes();
        this.pressionaEnter();        
    };
    
    this.pressionaEnter = () => {
        display.addEventListener('keyup', (e) => {
            if (e.keyCode === 13) {this.realizaConta();}
        })
    };
    
    this.clearDisplay = () => display.value = '';    
    this.apagaUm = () => display.value = display.value.slice(0, -1);
    this.btnParaDisplay = (valor) => {
        display.value += valor;
        display.focus();
    }
    this.realizaConta = () => {
        let conta = display.value;

        try {conta = eval(conta);
            if (Number.isNaN(conta) || typeof conta !== 'number') {
            alert('Conta inválida');
                return;
            }
            display.value = String(conta);
        } catch(e) {alert('Conta inválida');
            return;}
    };   
        
    this.cliqueBotoes = () => {
        document.addEventListener('click', (e) => {
            const el = e.target;    
            if(el.classList.contains('btn-num')) {this.btnParaDisplay(el.innerText);}
            if(el.classList.contains('btn-clear')) {this.clearDisplay();}
            if(el.classList.contains('btn-del')) {this.apagaUm();}
            if(el.classList.contains('btn-eq')) {this.realizaConta();}
        });
    };
}

const calculadora = new Calculadora();
calculadora.inicia();

