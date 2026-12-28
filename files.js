// ---------- YOUR FOLDERS ----------
// Each folder has an id, a name, a cover picture and a list of files.
// Every picture is in the photos folder, named with the folder id first: kart-from-behind.jpg
// To add a photo: put it in photos as id-name.jpg, then add a line here without the id:
//     ['name.jpg', 'What it shows'],
// A video goes in the videos folder as id-name.mp4, and needs a cover picture in photos: id-name.jpg
const folders = [
    { id: 'kart', name: 'Whole kart', cover: 'from-behind.jpg', files: [
        ['from-behind.jpg', 'The kart from behind'],
        ['with-seat.jpg', 'Seat, steering wheel and rear axle laid out on the frame'],
        ['top-view.jpg', 'Top view, tape marks everywhere'],
        ['steering-to-bumper.jpg', 'Steering wheel to rear bumper'],
        ['underside.jpg', 'Upside down on the shop table'],
        ['build-layout.jpg', 'Build layout for the electric version'],
    ] },
    { id: 'frame', name: 'Frame', cover: 'cut-tubes.jpg', files: [
        ['cut-tubes.jpg', 'Rear tubes cut apart'],
        ['measuring-1.jpg', 'Measuring the outer rail'],
        ['measuring-2.jpg', 'Measuring the outer rail, second shot'],
        ['rear-underside.jpg', 'Back half from underneath'],
        ['on-table.jpg', 'Frame on the welding table'],
        ['clamped-from-above.jpg', 'Lined up and clamped, from above'],
        ['side-rail.jpg', 'Side rail clamped down'],
        ['weld-marks.jpg', 'Joints circled for welding'],
    ] },
    { id: 'steering', name: 'Steering', cover: 'tie-rod.jpg', files: [
        ['tie-rod.jpg', 'Tie rod, pedal and spindle'],
        ['center-link.jpg', 'Steering column and tie rod joint'],
        ['spindle-close-up.jpg', 'Spindle close-up'],
        ['left-spindle.jpg', 'Spindle and front bumper'],
        ['pedal-side.jpg', 'Pedal linkage along the frame'],
    ] },
    { id: 'axle', name: 'Rear axle', cover: 'rear-axle.jpg', files: [
        ['rear-axle.jpg', 'Axle, bearings, brake and sprocket'],
        ['disc-brake.jpg', 'Disc brake close-up'],
    ] },
    { id: 'chain', name: 'Chain drive', cover: 'sprocket.jpg', files: [
        ['sprocket.jpg', 'Axle sprocket'],
        ['sketch.jpg', 'My sketch of the motor, chain, axle and brake'],
    ] },
    { id: 'engine', name: 'Gas engine', cover: 'from-above.jpg', files: [
        ['from-above.jpg', 'Engine from above'],
        ['position.jpg', 'Working out where the engine sits'],
        ['set-on-frame.jpg', 'Engine set on the frame'],
        ['next-to-rail.jpg', 'Engine next to the clamped rail'],
    ] },
    { id: 'motor', name: 'Electric motor', cover: 'ego-front.jpg', files: [
        ['ego-front.jpg', 'The lawnmower motor with its sprocket'],
        ['ego-side.jpg', 'From the side'],
        ['ego-back.jpg', 'The back of the motor'],
        ['ego-wires.jpg', 'Where the wires come out'],
        ['bench-test.mp4', 'Video: testing the motor on the bench'],
        ['laptop-test.mp4', 'Video: the motor hooked up to my laptop'],
        ['sept-17-57v.jpg', 'Test run at 57 V, September 17, 2026'],
        ['step-run-1.jpg', 'Kart Electromotor'],
        ['motor-test.jpg', 'Ego Gokart Motor'],
        ['step-run-2.jpg', 'First run (1strunego)'],
        ['step-up.jpg', 'Step up (stepup50)'],
    ] },
    // This one shows text instead of photos. Edit it in index.html: search for ELECTRICAL BREAKDOWN
    { id: 'electrical', name: 'Electrical breakdown', cover: 'cover.jpg', note: 'electrical-md', files: [] },
    { id: 'shop', name: 'In the shop', cover: 'me.jpg', files: [
        ['me.jpg', 'Me in the shop'],
        ['frame-on-side.mp4', 'Video: the frame on its side'],
        ['rails.mp4', 'Video: going over the rails'],
    ] },
];
