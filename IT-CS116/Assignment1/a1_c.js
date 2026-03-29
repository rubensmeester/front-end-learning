function calcu(calcValue) {

    switch (calcValue) {

        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
            
        calc.output.value += calcValue;
            break;

        case '+':
        case '-':
        case '*':
        case '/':
                calc.output.value += calcValue;
             break;

    case 'ce':
            calc.output.value = '';
          
            break;

        case '=':
            calc.output.value = eval(calc.output.value);
            break;


            
        default:
            calc.output.value = calc.output.value;
    }
}