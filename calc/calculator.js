const dis = document.getElementById("dis");
    function display(input) {
      if (dis.value === "0") {
        dis.value = input;  
      } else {
        dis.value += input; 
      }
    }

    function clearAll(){
      dis.value="0";
    }
    function calculate(){
      try {
        dis.value = eval(dis.value);
      } catch {
        dis.value = "Error";
      }
    }

    function lastdel(){
      dis.value = dis.value.slice(0,-1);
    }