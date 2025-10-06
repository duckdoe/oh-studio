const hBtn = document.querySelector( '.nav-bar1' );
const pBtn = document.querySelector( '.nav-bar2' );
const cBtn = document.querySelector( '.nav-bar3' );
const rect = document.querySelector( '.h-display' );
const video = document.querySelector( '.video' );

hBtn.addEventListener( 'click', () => {
  navMoveLeft( 'move-toLeft' )
} );
cBtn.addEventListener( 'click', () => {
  navMoveLeft( 'move-toRight' );
} );
pBtn.addEventListener( 'click', () => {
  reset()
} )


function navMoveLeft( where ) {
  if ( rect.classList.contains( 'move-toRight' ) ) {
    rect.classList.remove( 'move-toRight' );
  } else if ( rect.classList.contains( 'move-toLeft' ) ) {
    rect.classList.remove( 'move-toLeft' );
  } rect.classList.add( where );
}

function reset() {
  if ( !rect.classList.contains( 'move-toRight' ) ) {
    rect.classList.remove( 'move-toLeft' )
  } else {
    rect.classList.remove( 'move-toRight' )
  }
}

setTimeout( () => {
  video.play();
}, 3000 )