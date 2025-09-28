function page1animation() {
    var tl = gsap.timeline();

    tl.from("nav h1, nav .part2 h4, nav .part2 button ", {
        y: -30,
        duration: 0.5,
        delay: 1,
        opacity: 0,
        stagger: 0.1
    })

    tl.from(".center-part1 h1", {
        x: -200,
        opacity: 0,
        duration: 0.4,
    }, "-=0.3")

    tl.from(".center-part1 p", {
        x: -300,
        opacity: 0,
        duration: 0.3,
    })

    tl.from(".center-part1 button", {
        opacity: 0,
        duration: 0.4
    })
    tl.from(".center-part2 img", {
        opacity: 0,
        duration: 0.6,
        x: 200
    }, "-=0.6")

    tl.from(".section1bottom img", {
        opacity: 0,
        duration: .6,
        stagger: 0.10,
        y: 30,
    })

}

page1animation()

var tl2= gsap.timeline({
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        start: "top 80%",    
        end: "bottom 80%",
        scrub:2,
    }
})

tl2.from(".services",{
    y:30,
    opacity:0,
    duration:0.5
})


tl2.from(".elem.line1.left", {
  x: -300,
  opacity: 0,
  duration: 1
}, "anim1");


tl2.from(".elem.line1.right", {
  x: 300,
  opacity: 0,
  duration: 1
}, "anim1");


tl2.from(".elem.line2.left", {
  x: -300,
  opacity: 0,
  duration: 1
}, "anim2");


tl2.from(".elem.line2.right", {
  x: 300,
  opacity: 0,
  duration: 1
}, "anim2");




