//Constructor for the haord
function Horde() {
	//an array of zombies
	this.zombies = [];
    this.strength = 0;

	//call each zombies drawing code and update it's location ready to be drawn again
	this.drawZombies = function() {
		for (var i = 0; i < this.zombies.length; i++) {
			this.zombies[i].draw();
			this.zombies[i].updateLocation();
		}
	}

	//add n zombies to the horde
	this.addZombies = function(n) {
		for (var i = 0; i < n; i++) {
			this.zombies.push(new zombie(random(20, height - 50)))
		}
	}
  
    //check if each zombie has been clicked and wether it should be replaced
    this.checkClick = function() {
      for (var i = 0; i < this.zombies.length; i++) {
        let isClicked = this.zombies[i].clicked();
        if (isClicked) {
          this.zombies[i].health -= 1;
          //if zombie health is depleted, replace it
          if (this.zombies[i].health <= 0) {
            this.zombies[i] = new zombie(random(20, height - 50));
          }
        }
      }
    }
  
  this.checkLocation = function() {
     let isGameOver = false;
     for (var i = 0; i < this.zombies.length; i++) {
       if (this.zombies[i].x > windowWidth) {
         this.zombies[i] = new zombie(random(20, height - 50));
         this.strength +=1;
         
         
       }
     }
    if (this.strength >= 5) {
           isGameOver = true;
         }
     return isGameOver;
  }
}
