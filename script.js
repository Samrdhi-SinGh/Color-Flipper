 // 1.  Hex values:
    let array = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F'];

    const hexColorFlipper = function () {
      const inputElement = document.querySelector('.bck-color');

      let color;
      let hexColor = '#';


      for (let i = 0; i < 6; i++) {
        color = Math.floor(Math.random() * array.length);

        console.log(color);


        hexColor += array[color];
      }
      console.log(hexColor);

      document.body.style.backgroundColor = hexColor;

      inputElement.innerText = hexColor;

    }



     // 2. rgb values:

    // let FlipperBox = document.querySelector('.js-background');//This is the class of the div container 

    //   const rgbColorFlipper = function () {

    //   let inputElement = document.querySelector('.bck-color');

    //   let red = Math.floor(Math.random() * 256);//0 to 255
    //   let green = Math.floor(Math.random() * 256);//0 to 255
    //   let blue = Math.floor(Math.random() * 256);//0 to 255

    //   let rgb = `rgb(${red}, ${green}, ${blue})`;

    //   console.log(rgb);

    //   inputElement.innerText = rgb;

    //   FlipperBox.style.backgroundColor = rgb;//This will change the color of the box only.

    // }



    // 3. Array values:
  
    // let array = ['red', 'green', 'blue', 'orange', 'brown', 'pink'];

    // const colorFlipper = function () {
    //   let inputElement = document.querySelector('.bck-color');
    //   // console.log(colorChange);

    //   let color = Math.round(Math.random() * array.length);

    //   console.log(color);

    //   document.body.style.backgroundColor = array[color];

    //   colorChange.innerText = array[color];

    // }
