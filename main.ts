let Random = 0
input.onGesture(Gesture.Shake, function () {
    Random = randint(1, 3)
    if (Random == 1) {
        basic.showString("R")
    } else {
        if (Random == 2) {
            basic.showString("P")
        } else {
            basic.showString("S")
        }
    }
})
basic.forever(function () {
	
})
