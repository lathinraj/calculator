const setInput=(e)=>{
    // console.log(e.target)
    document.getElementById("display").value+=e.target.innerText


}


const getResult=()=>{
    // const result=eval(document.getElementById("display").value)
    const result=eval(display.value)
    // document.getElementById("display").value=result
    display.value=result
}

const allClear=()=>{
    display.value=""
}
const backSpace=()=>{
    display.value=display.value.slice(0,-1)
}