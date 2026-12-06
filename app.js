let fn = "";
let operator = "";
let sn = "";

let display = document.getElementById("display");

const appendNum=(num)=>{
    display.value = display.value + num;
}

const appendOp = (op)=>{
    fn = display.value ;
    operator = op;
    display.value = "";

}

const calc = ()=>{
    sn = Number(display.value);
    let n1 = Number(fn);

    let res ;

    switch(operator){
        case "+" : 
            res = sn+n1;
            break;
        case "-" :
            res = n1-sn;
            break;
        case "*" :
            res = sn*n1;
            break;
        case "/" :
            if (sn === 0) {
                res = "Cannot divide by zero";
            } else {
                res = n1 / sn;
            }
            break;
        default:
            res = "Invailid input";
            break;
    }

    display.value = res;
    fn = "";
    operator = "";
}

const clearDis=()=>{
    display.value="";
    fn = "";
    operator ="";
    sn = "";
}

const deleteNumber = () =>{
    display.value = display.value.slice(0,-1);
}