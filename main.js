/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

/**
 * MARK: de frontend
 */

// Stap 1: querySelector
// let scaleLink = document.querySelector...
const scaleLink = document.querySelector('a[href="#frontend"]');

// Stap 2: addEventListener
// scaleLink.addEventListener...
scaleLink.addEventListener("click", scale)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...

function scale(){
  scaleLink.classList.toggle("groot");
}

/**
 * MARK: de ampersand
 */

const ampersand = document.querySelector("a[href='#and']");

ampersand.addEventListener("click", goUp);

function goUp(){
  ampersand.classList.toggle("up");
}

/**
 * MARK: de development
 */

const developLink = document.querySelector("a[href='#development']");

developLink.addEventListener("dblclick", shake);
developLink.addEventListener('animationend', unshake);

function shake(){
  developLink.classList.add("shaking");
}

function unshake(){
  developLink.classList.remove("shaking")
}

/**
 * MARK: de sprint 5
 */

const sprint5Link = document.querySelector("a[href='#sprint-5'");

sprint5Link.addEventListener("focusin", chameleonize);
sprint5Link.addEventListener("focusout", deChameleonize);

function chameleonize(){
  sprint5Link.classList.add("colorChanging")
}

function deChameleonize(){
  sprint5Link.classList.remove("colorChanging")
}

/**
 * MARK: de fix
 */

const fixLink = document.querySelector("a[href='#fix']");

fixLink.addEventListener("mouseover", ruinTheFlow)
fixLink.addEventListener("click", fixTheFlow)
         
function ruinTheFlow(){
  fixLink.textContent = "Ruin";
}

function fixTheFlow(){
  fixLink.textContent = "Fix";

}

/**
 * MARK: the the
 */

const the = document.querySelector("a[href='#the']");

the.addEventListener("mouseover", stayStill);
the.addEventListener("mouseout", goSpinny);

function stayStill(){
  the.classList.remove("spinnnnn");
}

function goSpinny(){
  the.classList.add("spinnnnn");
}

/**
 * MARK: the flow
 */

const flippyFlow = document.querySelector("a[href='#flow'");

document.addEventListener("mousedown", flipTheFlow);
document.addEventListener("mouseup", unflipTheFlow)

function flipTheFlow(){
  flippyFlow.classList.add("flipped")
}

function unflipTheFlow(){
  flippyFlow.classList.remove("flipped");
}

/**
 *  MARK: the user
 */


// userLink identificeren zodat de js weet welk element er straks verandert moet worden
const userLink = document.querySelector("a[href='#user']");

const hexArray = ['0','0','0'];
const reverseHexArray = ['f', 'f', 'f'];

// als er op een toets wordt gedrukt
document.addEventListener("keydown", (event)=>{
  // uitvogelen welke knop er is gedrukt
  const keyName = event.key

  // knopinvoer veranderen naar getal
  const keyCode = keyName.toString( 32 ) // 32 is de max :( dus we kunnen geen w, x, y of z invoeren :(
  console.log("keycode: " + keyCode)
  

  let hexNum = parseInt(keyCode, 32) // de ingevoerde letter veranderen naar een getal
  console.log("hexNum: " + hexNum)


  if(isNaN(hexNum)||hexNum > 31){ //als het getal ongeldig is (Nan, bij een w, x, y of z) of veel te hoog (als je bijvoorbeeld alt of ctrl intypt), geef 0 terug
    hexNum = 0;
  }
  if(hexNum > 15){
    console.log(`too high! ${hexNum} minus 16 equals:`)
    hexNum = hexNum - 16;
  }

  // maak een variabele aan voor het tegenovergestelde getal voorde tegengestelde kleur straks
  reverseHexNum = 15-hexNum;

  console.log("hexNum: " + hexNum)
  console.log("reverseHexNum: " + reverseHexNum)

  // verander het verminderde getal weer in een hexadecimaal getal
  const hexaDecimal = hexNum.toString(16);
  const reverseHex = reverseHexNum.toString(16);
  
  console.log("hexaDecimal: " + hexaDecimal)
  console.log("reverseHex: " + reverseHex)

  // voeg het nieuwe hexadecimale getal toe aan de voorkant van de array, schuif de rest op
  hexArray.splice(0,0,hexaDecimal);
  reverseHexArray.splice(0,0,reverseHex);

  // en verwijder het laatste ding in de array
  hexArray.pop();
  reverseHexArray.pop();

  console.log(hexArray);
  console.log(reverseHexArray);

  // verander de array in een string die begint met een '#' (nu is het zeker weten een valide hexcode)
  const colour = "#" + hexArray.join('');
  const reverseColour = "#" + reverseHexArray.join('');

  console.log(colour)

  userLink.style.setProperty('--bgColour', colour);
  userLink.style.setProperty('--colour', reverseColour);

  userLink.textContent = colour;

});
