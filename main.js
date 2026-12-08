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