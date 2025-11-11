//constructor for the Zombies
function zombie(y) {
	//initial x so all zombies start to the left of the screen
	this.x = -10;
	this.y = y;
	//set a random speed
	
  
    //randomly create faster/stronger zombies
    let type = int(random(0,6));
    if (type == 5) {
      this.speed = random(1, 2);
      this.health = 1;
      this.colour = color(169, 251, 252);
      
    } else if (type == 4) {
      this.speed = random(0.2, 0.5);
      this.health = 3;
      this.colour = color(255, 136, 56);
      
    } else {
      this.speed = random(0.2, 0.5);
      this.health = 1;
      this.colour = color(128, 0, 128);
    }

	//draw the zombie to the screen
	this.draw = function() {
		push();
		//arms
		fill(this.colour);
		rect(this.x - 10, this.y - 50, 65, 15);
		rect(this.x - 10, this.y + 35, 65, 15);
		//shoulders
		rect(this.x - 20, this.y - 50, 35, 100, 10);
		//head
		fill(50);
		ellipse(this.x, this.y, 50);
		pop();
	}

	//update the zombies x location as it lumbers across the screen
	this.updateLocation = function() {
		this.x += this.speed;
	}
  
  
    this.clicked = function() {
      let d = dist(mouseX, mouseY, this.x, this.y);
      if (d < 25) {
        return true;
      } else {
        return false;
      }
    }
}