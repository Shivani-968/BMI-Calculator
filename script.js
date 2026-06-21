const form=document.querySelector('form');
form.addEventListener('submit',function(e){
  e.preventDefault();
  const height=parseInt(document.querySelector('#height').value);
  const weight=parseInt(document.querySelector('#weight').value);
  const result=document.querySelector('#results');
  const wg=document.querySelector('#weight-guide');
  if(height<0||height===''||isNaN(height)){
    result.innerHTML='Please give a valid height';
  }
  else if(weight<0||weight===''||isNaN(weight)){
    result.innerHTML='Please give a valid weight';
  }else{
    const bmi=(weight/((height*height)/10000)).toFixed(2);
    result.innerHTML=`BMI:${bmi}`;
    if(bmi<18.6){
      wg.innerHTML='<h1>Under Weight</h1>';
    }else if(bmi>18.6&&bmi<24.9){
      wg.innerHTML='<h1>Normal Range</h1>';
    }else{
      wg.innerHTML='<h1>Over Weight</h1>';
    }
  }
});