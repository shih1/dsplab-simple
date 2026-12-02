// Simple Edition: all 152 descriptions and notes rewritten in ultra-simple plain English.
const LIBRARY = [
 {
  "area": "Sound and signals",
  "topics": [
   {
    "id": "waves",
    "name": "Sound and waveforms",
    "blurb": "How sound waves work and how we measure their size and speed.",
    "items": [
     {
      "id": "UnitCircleSine",
      "title": "Where the sine wave comes from",
      "desc": "A dot spinning around a circle draws a smooth wave as time moves on.",
      "notes": "<ul>\n<li><b>Spinning dot:</b> Watch the red dot go round the circle and track its height over time.</li>\n<li><b>One full loop:</b> One complete trip around the circle draws one full wave from start to finish.</li>\n<li><b>Circle size:</b> A bigger circle makes a taller wave, which means a louder sound.</li>\n<li><b>Spin speed:</b> Spinning faster packs in more waves per second, which makes the pitch higher.</li>\n</ul>",
      "dur": 19,
      "sound": false
     },
     {
      "id": "PeriodFrequencyWavelength",
      "title": "Period, frequency and wavelength",
      "desc": "Higher pitch means faster waves and shorter sound waves traveling through the air.",
      "notes": "<ul>\n<li><b>Time per wave:</b> The red bracket marks how long one single wave takes to finish.</li>\n<li><b>Pitch vs speed:</b> Double the pitch and each wave takes half as long; halve it and waves stretch.</li>\n<li><b>Sound in air:</b> Bunched-up lines show squeezed air moving forward like ripples across a room.</li>\n<li><b>Wave length:</b> Higher pitches have tiny waves, while low bass has huge waves that fill whole rooms.</li>\n</ul>",
      "dur": 38,
      "sound": false
     },
     {
      "id": "WaveformTypes",
      "title": "Four basic waveforms",
      "desc": "Four wave shapes at the same pitch sound totally different because of their extra tones.",
      "notes": "<ul>\n<li><b>Four shapes:</b> Sine, square, triangle, and sawtooth waves all play the exact same note.</li>\n<li><b>Extra tones:</b> The bars show overtones (extra high tones) that give each shape its own color.</li>\n<li><b>Listen closely:</b> Sine sounds smooth, triangle sounds soft, square sounds hollow, and sawtooth sounds bright and buzzy.</li>\n<li><b>Building a square:</b> Stacking softer, higher smooth waves on top of a sine slowly sharpens its corners.</li>\n</ul>",
      "dur": 63,
      "sound": true
     },
     {
      "id": "PhaseDifference",
      "title": "Phase difference",
      "desc": "Delaying one copy of a wave makes two identical sounds either boost or cancel out.",
      "notes": "<ul>\n<li><b>Lined up:</b> With no delay, both waves match up and combine into one wave twice as loud.</li>\n<li><b>Small delay:</b> Shifting the orange wave a quarter-step weakens the green combined wave and drops the volume.</li>\n<li><b>Half-step delay:</b> Shifting by half a wave lines up peaks with dips, canceling the sound to silence.</li>\n<li><b>Why it matters:</b> Misaligned mics or flipped speaker wires cause this same cancellation and thin out your sound.</li>\n</ul>",
      "dur": 30,
      "sound": true
     },
     {
      "id": "RMSExplained",
      "title": "RMS: root of the mean of the squares",
      "desc": "How we measure a wave's real average strength instead of letting positives and negatives cancel.",
      "notes": "<ul>\n<li><b>Zero average:</b> A wave spends equal time above and below zero, so a plain average reads zero.</li>\n<li><b>Flip it positive:</b> Squaring every point flips the bottom half up so nothing cancels out anymore.</li>\n<li><b>Find the middle:</b> Averaging the squared wave and taking its root gives the true steady strength.</li>\n<li><b>Why it matters:</b> This RMS (average strength) number tells you how much real power and loudness a signal carries.</li>\n</ul>",
      "dur": 26,
      "sound": false
     },
     {
      "id": "OscilloscopeReading",
      "title": "Reading an oscilloscope",
      "desc": "Count grid squares on a wave display to find how tall and fast a signal is.",
      "notes": "<ul>\n<li><b>The grid:</b> Up-and-down squares measure signal height, while left-to-right squares measure time.</li>\n<li><b>Read the height:</b> Count squares from bottom to top and multiply by the height setting to get loudness.</li>\n<li><b>Read the speed:</b> Count squares across one full wave to find how long it takes and its pitch.</li>\n<li><b>Zooming in:</b> Changing the grid scale makes the wave look bigger or wider without changing the signal.</li>\n</ul>",
      "dur": 27,
      "sound": false
     },
     {
      "id": "TimeAndFrequency",
      "title": "Two views of the same signal",
      "desc": "See and hear how one musical note looks as a moving wave and as frequency bars.",
      "notes": "<ul>\n<li><b>Stacking tones:</b> Adding extra smooth waves changes the shape on the left and adds bars on the right.</li>\n<li><b>Two views:</b> The left side shows the wave over time; the right shows which pitches are inside.</li>\n<li><b>Same pitch, richer sound:</b> Adding higher tones keeps the same note but turns a plain beep into a real sound.</li>\n<li><b>Why instruments differ:</b> Changing the balance of those bars changes the tone color, like violin versus flute.</li>\n</ul>",
      "dur": 39,
      "sound": true
     }
    ]
   },
   {
    "id": "levels",
    "name": "Levels and loudness",
    "blurb": "How we measure volume, keep audio clean, and judge real loudness.",
    "items": [
     {
      "id": "Decibels",
      "title": "Decibels",
      "desc": "Decibels turn huge volume jumps into simple steps, and digital meters count down from zero.",
      "notes": "<ul>\n<li><b>Comparing levels:</b> Decibels (volume steps) compare two sizes, so two matching signals read zero.</li>\n<li><b>Simple steps:</b> Doubling a signal always adds six steps; cutting it in half drops six steps.</li>\n<li><b>Why we use them:</b> Decibels pack massive volume ranges into small, easy numbers that match how we hear.</li>\n<li><b>Digital ceiling:</b> Digital meters put the loudest possible limit at zero, so normal audio reads negative.</li>\n</ul>",
      "dur": 44,
      "sound": false
     },
     {
      "id": "GainAndDecibels",
      "title": "Gain, polarity and decibels",
      "desc": "Turning gain up or down stretches a wave taller, shrinks it smaller, or flips it.",
      "notes": "<ul>\n<li><b>Scaling every dot:</b> Gain multiplies every sample by the same number, stretching or shrinking the whole wave.</li>\n<li><b>Too much gain:</b> Pushing the wave past the red ceiling lines flattens the peaks and causes harsh distortion.</li>\n<li><b>Turning it down:</b> Cutting the height in half drops the level by six decibels each time.</li>\n<li><b>Negative gain:</b> A minus sign flips the wave upside down with the exact same loudness on its own.</li>\n</ul>",
      "dur": 24,
      "sound": false
     },
     {
      "id": "DCOffset",
      "title": "Offset, headroom and removal",
      "desc": "A wave pushed off center wastes space at the top and clips much too early.",
      "notes": "<ul>\n<li><b>Centered wave:</b> A healthy sound wave sits right on the middle line with equal room above and below.</li>\n<li><b>Shifted off center:</b> Pushing the wave up or down wastes headroom (spare volume space) so peaks clip sooner.</li>\n<li><b>Hidden trouble:</b> You cannot hear the shift itself, but it causes nasty clicks when clips start or stop.</li>\n<li><b>Easy fix:</b> Subtracting the average shifts the wave right back to center and restores full headroom.</li>\n</ul>",
      "dur": 17,
      "sound": false
     },
     {
      "id": "GainStagingNoise",
      "title": "Why gain goes at the start",
      "desc": "Boost a quiet mic early at the preamp so you do not boost background hiss later.",
      "notes": "<ul>\n<li><b>Good start:</b> Setting enough preamp (mic booster) gain keeps the voice loud and far above converter hiss.</li>\n<li><b>Too quiet:</b> Recording too softly leaves the voice sitting dangerously close to the built-in background noise.</li>\n<li><b>Boosting later fails:</b> Turning up a quiet recording in your software raises the background hiss right along with it.</li>\n<li><b>Main rule:</b> Set a strong level at the very start, because noise added later cannot be undone.</li>\n</ul>",
      "dur": 21,
      "sound": false
     },
     {
      "id": "CrestFactor",
      "title": "Crest factor",
      "desc": "The gap between a sound's sharpest peaks and its steady average shows how punchy it is.",
      "notes": "<ul>\n<li><b>Peak vs average:</b> Crest factor is simply the gap between the tallest spikes and the steady green average.</li>\n<li><b>Steady waves:</b> Smooth and flat waves stay near their peak, leaving almost no gap at all.</li>\n<li><b>Punchy drums:</b> Real drums have huge, quick spikes with quiet space between them, giving a big gap.</li>\n<li><b>Heavy squashing:</b> Crushing those spikes raises the average loudness, but kills the punch and life of the drums.</li>\n</ul>",
      "dur": 30,
      "sound": false
     },
     {
      "id": "InterSamplePeak",
      "title": "The samples can be lower than the waveform",
      "desc": "Digital dots can all look safe while the real sound wave between them clips.",
      "notes": "<ul>\n<li><b>Safe-looking dots:</b> Every digital sample sits right at the limit, so a basic meter says nothing is clipping.</li>\n<li><b>Hidden real peaks:</b> The smooth blue wave connecting those dots rises higher right between the samples.</li>\n<li><b>Why it clips:</b> Your playback chip rebuilds that smooth wave, so it distorts even when basic meters look fine.</li>\n<li><b>What to do:</b> Use a true-peak meter and leave a little spare room below the ceiling.</li>\n</ul>",
      "dur": 14,
      "sound": false
     },
     {
      "id": "NormalisationLoudness",
      "title": "Peak vs RMS: hearing the difference",
      "desc": "Matching highest peaks leaves a steady tone sounding way louder than punchy drums.",
      "notes": "<ul>\n<li><b>Matching peaks:</b> Scaling both sounds to the same highest spike makes the steady tone sound much louder.</li>\n<li><b>Why it happens:</b> The steady tone stays loud constantly, while drums only spike briefly and sit quiet between hits.</li>\n<li><b>Matching averages:</b> Raising the drums to match the tone's average strength makes both sound about equally loud.</li>\n<li><b>Watch the ceiling:</b> Matching averages pushes drum spikes past the limit, so you need a limiter to stop clipping.</li>\n</ul>",
      "dur": 24,
      "sound": true
     },
     {
      "id": "LoudnessNormalisation",
      "title": "What loudness normalisation does",
      "desc": "Streaming apps turn overly squashed songs down, letting punchier mixes win.",
      "notes": "<ul>\n<li><b>Two masters:</b> Track A is squashed super loud; Track B keeps its natural peaks and quiet breathing room.</li>\n<li><b>Level playing field:</b> Streaming services turn every song to the same target loudness, pulling Track A way down.</li>\n<li><b>Punch wins:</b> At the same loudness, Track B still has taller peaks, so it sounds fuller and punchier.</li>\n<li><b>Takeaway:</b> Crushing a mix for extra loudness gains zero volume on streaming and just ruins the punch.</li>\n</ul>",
      "dur": 16,
      "sound": false
     }
    ]
   }
  ]
 },
 {
  "area": "Going digital",
  "topics": [
   {
    "id": "sampling",
    "name": "Sampling and aliasing",
    "blurb": "Turning a smooth sound into snapshots, and what goes wrong at high pitches.",
    "items": [
     {
      "id": "ContinuousDiscrete",
      "title": "Continuous and discrete",
      "desc": "Four ways to represent a wave, from smooth real sound to plain digital numbers.",
      "notes": "<ul>\n<li><b>Blue (real sound):</b> Smooth in time and height, able to hit any value at any moment.</li>\n<li><b>Yellow (snapshots):</b> Measured only at regular ticks, turning smooth time into separate points.</li>\n<li><b>Orange (stepped height):</b> Rounded to fixed height levels, turning smooth height into clean steps.</li>\n<li><b>Green (digital):</b> Both at once—just a list of whole numbers taken at regular ticks.</li>\n</ul>",
      "dur": 18,
      "sound": false
     },
     {
      "id": "Sampling",
      "title": "From continuous to discrete",
      "desc": "Measuring a smooth sound wave at regular ticks turns it into a list of numbers.",
      "notes": "<ul>\n<li><b>Smooth wave:</b> Real sound has a height at every single instant in time.</li>\n<li><b>Regular ticks:</b> Sampling only checks the wave's height at steady, evenly spaced moments.</li>\n<li><b>Number list:</b> You end up with a plain list of heights, dropping everything in between.</li>\n</ul>",
      "dur": 31,
      "sound": false
     },
     {
      "id": "AliasingSweep",
      "title": "Aliasing above Nyquist",
      "desc": "When a pitch rises past half the snapshot rate, the snapshots fake a lower pitch.",
      "notes": "<ul>\n<li><b>Slow enough:</b> Below half the snapshot rate (the Nyquist limit), the yellow wave matches the real pitch.</li>\n<li><b>Too fast:</b> Above that limit, the snapshots connect into a fake lower pitch that slides downward.</li>\n<li><b>Dead spots:</b> At exact multiples of the limit, the snapshots can flatten out or vanish completely.</li>\n<li><b>Hear it:</b> As the real tone climbs past halfway, you hear a fake tone drop back down.</li>\n</ul>",
      "dur": 45,
      "sound": true
     },
     {
      "id": "AliasFolding",
      "title": "Aliasing as reflection",
      "desc": "Pitches above the speed limit bounce back down like light reflecting off a mirror.",
      "notes": "<ul>\n<li><b>Safe zone:</b> As a pitch rises up to half the snapshot rate, it stays accurate.</li>\n<li><b>Mirror bounce:</b> Past that limit, the pitch folds backward instead of going higher.</li>\n<li><b>Bouncing back and forth:</b> Keep raising the pitch and its fake copy keeps bouncing between zero and the limit.</li>\n</ul>",
      "dur": 28,
      "sound": false
     },
     {
      "id": "SquareWaveAliasing",
      "title": "Why aliasing sounds bad: harmonics",
      "desc": "High overtones in a square wave fold back down as ugly, out-of-tune digital whistles.",
      "notes": "<ul>\n<li><b>Hidden overtones:</b> A sharp square wave contains lots of extra high pitches stacked above the main note.</li>\n<li><b>Wrong notes:</b> Overtones past the speed limit fold back to clashing pitches that don't match the note.</li>\n<li><b>Hear the mess:</b> In the first sweep, listen for harsh whistles sliding down while the note climbs up.</li>\n<li><b>Clean version:</b> Removing those too-high overtones first leaves a clean rising note with zero harsh whistles.</li>\n</ul>",
      "dur": 37,
      "sound": true
     },
     {
      "id": "OversamplingFilter",
      "title": "Oversampling makes the filter easy",
      "desc": "Taking snapshots four times faster gives the blocker filter huge room to work cleanly.",
      "notes": "<ul>\n<li><b>Tight squeeze:</b> At normal speed, a filter must block everything right above human hearing, which is hard to build.</li>\n<li><b>Go 4x faster:</b> Sampling four times faster pushes the danger zone far away, so a simple, gentle filter works.</li>\n<li><b>Slow back down:</b> Afterward, a clean digital filter trims off the extra highs and lowers the speed back to normal.</li>\n</ul>",
      "dur": 19,
      "sound": false
     }
    ]
   },
   {
    "id": "quantisation",
    "name": "Numbers, quantisation and dither",
    "blurb": "Rounding each sound snapshot to a number, and the tiny noise that adds.",
    "items": [
     {
      "id": "NoiseOnCable",
      "title": "Noise on a cable: analogue vs digital",
      "desc": "Cable fuzz ruins a smooth signal, but a digital receiver rebuilds clean ones and zeros.",
      "notes": "<ul>\n<li><b>Fuzz on the wire:</b> Both cables pick up the exact same static along the way.</li>\n<li><b>Analogue (smooth):</b> The receiver cannot tell the fuzz from the real sound, so the noise stays forever.</li>\n<li><b>Digital cleans up:</b> It only checks whether each pulse is high or low, rebuilding crisp green bits.</li>\n<li><b>Cliff edge:</b> Digital stays spotless until noise gets huge—then bits flip red and the signal breaks fast.</li>\n</ul>",
      "dur": 23,
      "sound": false
     },
     {
      "id": "BinaryConversion",
      "title": "Decimal and binary",
      "desc": "Computers write normal numbers like 45 using only ones and zeros built from doubling columns.",
      "notes": "<ul>\n<li><b>Doubling columns:</b> Each binary slot is worth twice the one to its right: 1, 2, 4, 8, and up.</li>\n<li><b>Subtracting method:</b> Fit the biggest doubling values into 45—32, 8, 4, and 1—to mark the ones.</li>\n<li><b>Dividing method:</b> Keep dividing 45 by 2 and read the leftovers from bottom to top for the same answer.</li>\n</ul>",
      "dur": 27,
      "sound": false
     },
     {
      "id": "TwosComplementWheel",
      "title": "Negative sample values: two's complement",
      "desc": "Digital audio uses a wrap-around number wheel to store positive and negative wave heights.",
      "notes": "<ul>\n<li><b>Number wheel:</b> Counting up goes from zero to positive numbers, then wraps straight to the biggest negative number.</li>\n<li><b>Sign bit:</b> The very first bit tells you the side: 0 means zero or positive, 1 means negative.</li>\n<li><b>Extra negative slot:</b> Because zero sits on the positive side, there is always one extra negative number.</li>\n<li><b>Hard clipping:</b> If a sound goes louder than the max number, its peaks get chopped completely flat.</li>\n</ul>",
      "dur": 28,
      "sound": false
     },
     {
      "id": "Quantisation",
      "title": "Quantisation and bit depth",
      "desc": "Rounding each snapshot to fixed height steps adds tiny stair-step noise; more bits shrink it.",
      "notes": "<ul>\n<li><b>Rounding to steps:</b> Each snapshot snaps to the nearest height level and gets stored as a binary number.</li>\n<li><b>Red error:</b> The tiny gap between the smooth wave and the rounded step becomes background noise.</li>\n<li><b>More bits help:</b> Adding bits packs in way more steps, shrinking the rounding error and cleaning up the sound.</li>\n<li><b>Hear it:</b> At 16 bits the note sounds clean; at 4 and 2 bits it turns gritty and buzzy.</li>\n</ul>",
      "dur": 41,
      "sound": true
     },
     {
      "id": "BitDepthDynamicRange",
      "title": "Dynamic range ≈ 6.02n dB",
      "desc": "Every extra bit doubles the number of height steps and widens the quiet-to-loud range.",
      "notes": "<ul>\n<li><b>Growing range:</b> Each extra bit doubles the available steps, letting you capture quieter details without noise.</li>\n<li><b>16 vs 24 bits:</b> 16 bits already covers a huge loud-to-quiet span; 24 bits stretches even further on paper.</li>\n<li><b>Real-world ceiling:</b> Real hardware hits a noise wall around the yellow line, so 24 bits mainly gives safe recording headroom.</li>\n</ul>",
      "dur": 13,
      "sound": false
     },
     {
      "id": "DitherLowLevel",
      "title": "Dither",
      "desc": "Adding a whisper of random hiss before rounding saves quiet sounds from harsh stair-step distortion.",
      "notes": "<ul>\n<li><b>Without dither:</b> A super-quiet wave gets crushed into a harsh, square-looking staircase with ugly buzz.</li>\n<li><b>Add tiny noise:</b> Mixing in faint random hiss before rounding makes samples bounce above and below the step.</li>\n<li><b>Hidden detail returns:</b> On average, those bounces trace the smooth original wave—even when it's smaller than one step.</li>\n<li><b>Hear the trade-off:</b> Dither swaps ugly digital buzz for a gentle, steady hiss that sounds much cleaner in fade-outs.</li>\n</ul>",
      "dur": 34,
      "sound": true
     }
    ]
   },
   {
    "id": "converters",
    "name": "Converters and interfaces",
    "blurb": "How chips turn sound into numbers and back, and send it down wires.",
    "items": [
     {
      "id": "ZOHReconstruction",
      "title": "From numbers back to a smooth wave",
      "desc": "A player chip holds each number as a flat step, then a filter smooths the staircase.",
      "notes": "<ul>\n<li><b>Staircase output:</b> The converter holds each number steady until the next arrives, drawing a blocky staircase.</li>\n<li><b>Fake high copies:</b> Those sharp step corners create unwanted high-pitch copies above the real sound.</li>\n<li><b>Smoothing filter:</b> A filter chops off those extra high copies, turning the staircase right back into a smooth wave.</li>\n</ul>",
      "dur": 20,
      "sound": false
     },
     {
      "id": "SuccessiveApproximation",
      "title": "Successive approximation (SAR) ADC",
      "desc": "This converter plays high-low guessing, testing one bit at a time to measure a voltage.",
      "notes": "<ul>\n<li><b>Half-step weights:</b> Each bit represents half the voltage of the bit before it, from biggest to smallest.</li>\n<li><b>Guess and check:</b> It flips on the biggest bit, checks if the guess is too high, and keeps or clears it.</li>\n<li><b>Fast result:</b> Moving left to right, six quick high-low checks lock in a 6-bit measurement of the voltage.</li>\n</ul>",
      "dur": 22,
      "sound": false
     },
     {
      "id": "DeltaModulation",
      "title": "Delta modulation",
      "desc": "A super-simple 1-bit method that just steps up or down to chase the sound wave.",
      "notes": "<ul>\n<li><b>One bit per step:</b> Instead of full numbers, it only sends 1 for step up or 0 for step down.</li>\n<li><b>Wiggle noise:</b> When the sound holds flat, the orange staircase still jitters up and down by one step.</li>\n<li><b>Falling behind:</b> When the sound shoots up or down too fast, the staircase cannot climb quickly enough to keep up.</li>\n</ul>",
      "dur": 18,
      "sound": false
     },
     {
      "id": "SigmaDelta1Bit",
      "title": "A 1-bit stream carries a waveform",
      "desc": "Sending millions of simple plus-or-minus pulses per second encodes a smooth wave by pulse crowding.",
      "notes": "<ul>\n<li><b>Ultra-fast 1-bit stream:</b> Each snapshot is just a single up or down pulse, taken millions of times a second.</li>\n<li><b>Crowding carries height:</b> Where the wave is high, pulses crowd upward; where it's low, they crowd downward.</li>\n<li><b>Average it back:</b> Smoothing out the pulse stream instantly brings back the clean green sound wave.</li>\n</ul>",
      "dur": 20,
      "sound": false
     },
     {
      "id": "SigmaDeltaChain",
      "title": "Inside a sigma-delta converter",
      "desc": "A feedback loop steers a 1-bit stream so its running average matches the input wave.",
      "notes": "<ul>\n<li><b>Constant self-correction:</b> The chip compares the input against its own 1-bit output and adds up the running error.</li>\n<li><b>Steered pulses:</b> That running error flips the output up or down so the pulse mix matches the input's exact height.</li>\n<li><b>Pushing noise away:</b> The feedback loop shoves ugly 1-bit rounding noise way up past human hearing.</li>\n<li><b>Clean finish:</b> A final filter strips out that ultra-high noise, leaving a smooth, detailed digital sound.</li>\n</ul>",
      "dur": 68,
      "sound": false
     },
     {
      "id": "PCMStream",
      "title": "Pulse code modulation (PCM)",
      "desc": "Standard digital audio turns snapshots into binary words and sends them down a wire as pulses.",
      "notes": "<ul>\n<li><b>Numbers to bits:</b> Each rounded snapshot becomes a short binary code, like 6 turning into 110.</li>\n<li><b>Down the wire:</b> Those codes line up one after another as high and low voltage pulses.</li>\n<li><b>The timing catch:</b> Long runs of identical 1s or 0s look flat, making it easy for the receiver to lose count.</li>\n</ul>",
      "dur": 18,
      "sound": false
     },
     {
      "id": "ChannelCodes",
      "title": "Channel codes",
      "desc": "Clever pulse patterns pack timing ticks right into the wire so receivers never lose count.",
      "notes": "<ul>\n<li><b>Plain pulses drift:</b> Simple high-or-low codes go flat during repeated bits, giving the receiver no timing clues.</li>\n<li><b>Orange dots show ticks:</b> Every voltage flip acts like a metronome tick that keeps the receiver locked in step.</li>\n<li><b>Self-clocking codes:</b> Smart audio and network codes force a flip on every single bit so timing never drifts.</li>\n</ul>",
      "dur": 25,
      "sound": false
     },
     {
      "id": "TDMandAES3",
      "title": "Time division multiplexing",
      "desc": "Multiple audio channels share one cable by taking turns in neat, repeating time slots.",
      "notes": "<ul>\n<li><b>Taking turns:</b> Different audio channels take turns sending their snapshots down one wire in fixed time slots.</li>\n<li><b>Start marker:</b> A special marker kicks off every group of slots so the receiver knows which channel is which.</li>\n<li><b>Packed audio frames:</b> Pro audio cables pack the marker, sound bits, extra info, and an error check into each slot.</li>\n</ul>",
      "dur": 25,
      "sound": false
     },
     {
      "id": "JitterError",
      "title": "Jitter",
      "desc": "Slightly wobbly snapshot timing records the wrong wave height, hurting high pitches the most.",
      "notes": "<ul>\n<li><b>Wobbly clock:</b> If snapshots happen a hair too early or late, the chip reads the wrong wave height.</li>\n<li><b>Red errors:</b> Those tiny height mistakes turn directly into unwanted background noise and fuzz.</li>\n<li><b>High pitches hurt more:</b> Fast-moving high notes change steeply, so the same tiny timing wobble causes much bigger errors.</li>\n<li><b>Why clocks matter:</b> Good converters need rock-steady clocks accurate to trillionths of a second.</li>\n</ul>",
      "dur": 19,
      "sound": false
     }
    ]
   }
  ]
 },
 {
  "area": "Signal processing",
  "topics": [
   {
    "id": "systems",
    "name": "Systems and convolution",
    "blurb": "How predictable audio systems behave and how they blend two signals together.",
    "items": [
     {
      "id": "LTIProperties",
      "title": "LTI properties",
      "desc": "Three simple rules that make a predictable audio system easy to calculate.",
      "notes": "<ul>\n<li><b>Scaling:</b> Stretch or flip the input signal, and the output stretches or flips the exact same way.</li>\n<li><b>Delay:</b> Send the input in later, and the exact same output just shows up later.</li>\n<li><b>Adding:</b> Feed two signals in together, and the output is simply their two separate outputs added up.</li>\n<li><b>Why it matters:</b> Because of these three rules, we can predict the output for any sound using convolution.</li>\n</ul>",
      "dur": 44,
      "sound": false
     },
     {
      "id": "ConvolutionFlipSlide",
      "title": "Flip and slide",
      "desc": "Flip one signal backward, slide it past the other, and multiply overlapping points.",
      "notes": "<ul>\n<li><b>Flip it:</b> Reverse the second signal backward and line up its start with the first signal.</li>\n<li><b>Multiply and add:</b> Multiply every overlapping pair of dots and add them up to get one output dot.</li>\n<li><b>Slide along:</b> Nudge the flipped signal forward one step at a time and repeat for every output dot.</li>\n<li><b>Longer result:</b> The finished output is always longer than either starting signal because of the slide-out tail.</li>\n</ul>",
      "dur": 49,
      "sound": false
     },
     {
      "id": "ConvolutionSuperposition",
      "title": "Convolution as a sum of impulse responses",
      "desc": "Two ways to picture convolution: stacking shifted copies of either signal gives the same answer.",
      "notes": "<ul>\n<li><b>First view:</b> Each dot of the filter stamps down a resized, shifted copy of the input signal.</li>\n<li><b>Second view:</b> Each dot of the input stamps down a resized, shifted copy of the filter's ring-out shape.</li>\n<li><b>Same result:</b> Stack all the copies and add them up—both ways produce the exact same output.</li>\n</ul>",
      "dur": 41,
      "sound": false
     },
     {
      "id": "ConvolutionTwoViews",
      "title": "Two views of convolution",
      "desc": "Stacking shifted copies of the input or the filter always lands on the same output.",
      "notes": "<ul>\n<li><b>Copy the input:</b> Each filter number creates a resized, delayed copy of the whole input, then stacks them up.</li>\n<li><b>Copy the filter:</b> Flip the roles—each input dot triggers a resized, delayed copy of the filter's echo shape.</li>\n<li><b>Order never matters:</b> Both stacks add up to the exact same wave, so swapping the two signals changes nothing.</li>\n</ul>",
      "dur": 41,
      "sound": false
     },
     {
      "id": "FastConvolution",
      "title": "Fast convolution",
      "desc": "Multiplying frequency maps gives the exact same result as sliding, and runs way faster.",
      "notes": "<ul>\n<li><b>The shortcut:</b> Convert both signals into frequency maps, multiply them together, and convert back to sound.</li>\n<li><b>Exact match:</b> The dots land right inside the circles from slow direct sliding—zero difference in the result.</li>\n<li><b>Massive speedup:</b> Direct sliding gets painfully slow on long echoes, while the shortcut stays fast for real-time reverb.</li>\n</ul>",
      "dur": 26,
      "sound": false
     }
    ]
   },
   {
    "id": "fourier",
    "name": "Fourier analysis",
    "blurb": "Breaking any sound wave into simple spinning waves and seeing its frequencies.",
    "items": [
     {
      "id": "ComplexNumberForms",
      "title": "Rectangular and polar form",
      "desc": "Two ways to describe an arrow on a grid: steps across and up, or length and angle.",
      "notes": "<ul>\n<li><b>Grid steps:</b> Rectangular form locates the arrow tip by walking right-left, then up-down.</li>\n<li><b>Length and angle:</b> Polar form points to the exact same spot using the arrow's length and tilt angle.</li>\n<li><b>Mirror flip:</b> The conjugate flips the arrow upside down—same length, exact opposite angle.</li>\n</ul>",
      "dur": 36,
      "sound": false
     },
     {
      "id": "EulerFormula",
      "title": "The rotating phasor",
      "desc": "A single spinning arrow on a circle draws both a cosine wave and a sine wave.",
      "notes": "<ul>\n<li><b>Spinning arrow:</b> As the angle grows, the arrow tip sweeps steadily around a circle of size one.</li>\n<li><b>Two waves at once:</b> Its left-right shadow draws a cosine wave, while its up-down shadow draws a sine wave.</li>\n<li><b>Why it matters:</b> Frequency tools use spinning arrows like this as their basic building blocks for every sound.</li>\n</ul>",
      "dur": 26,
      "sound": false
     },
     {
      "id": "ComplexExponentialHelix",
      "title": "Three views of a complex exponential",
      "desc": "A spinning arrow moving forward through time traces a 3D corkscrew with three familiar shadows.",
      "notes": "<ul>\n<li><b>The corkscrew:</b> Move a spinning arrow forward in time and its tip traces a smooth 3D spiral.</li>\n<li><b>Side shadows:</b> Look from the top to see a cosine wave, or from the side to see a sine wave.</li>\n<li><b>End-on view:</b> Look straight down the time axis and the spiral collapses into a flat circle.</li>\n<li><b>One motion:</b> All three shapes are just different camera angles on the exact same turning arrow.</li>\n</ul>",
      "dur": 83,
      "sound": false
     },
     {
      "id": "FourierSeriesSynthesis",
      "title": "Building a square wave",
      "desc": "Stacking smooth odd-numbered waves on top of each other gradually carves out a sharp square wave.",
      "notes": "<ul>\n<li><b>Odd layers only:</b> A square wave is built by stacking smaller and smaller odd-numbered waves one by one.</li>\n<li><b>Sharper edges:</b> Each new wave flattens the yellow top and steepens the sides, though tiny corner bumps always remain.</li>\n<li><b>Split energy:</b> Each wave splits its strength evenly between a forward-spinning and backward-spinning frequency pair.</li>\n<li><b>🔊 Listen closely:</b> As higher waves join in, the pitch stays the same while the tone gets brighter and buzzier.</li>\n</ul>",
      "dur": 36,
      "sound": true
     },
     {
      "id": "DFTBasisFunctions",
      "title": "Cosines and sines of the DFT",
      "desc": "A short digital snapshot only has room for a handful of distinct spinning test waves.",
      "notes": "<ul>\n<li><b>Stepping around:</b> Each test wave hops around the circle, finishing a set number of full spins in four steps.</li>\n<li><b>Fast spins repeat:</b> Spin too fast and the dots land on the exact same spots as a slower wave—that's aliasing.</li>\n<li><b>Backward spins:</b> The third wave lands on the mirror spots of the first, spinning backward as a negative frequency.</li>\n<li><b>Fixed set:</b> Four sample points only give four unique test waves, no matter how fast you try to spin.</li>\n</ul>",
      "dur": 79,
      "sound": false
     },
     {
      "id": "AnalysingSignal",
      "title": "Probing a signal with an analysing sinusoid",
      "desc": "Test if a frequency hides inside a signal by multiplying them together and summing the result.",
      "notes": "<ul>\n<li><b>Matching wave:</b> Multiply a signal by a matching test wave in step, and the positive scores pile up big.</li>\n<li><b>Wrong frequency:</b> Use a different frequency and the pluses and minuses cancel out to roughly zero.</li>\n<li><b>The phase trap:</b> Even the right frequency cancels to zero if the test wave starts a quarter-cycle out of step.</li>\n<li><b>Two probes fix it:</b> Test with both a cosine and sine wave together so you catch the signal at any timing.</li>\n</ul>",
      "dur": 77,
      "sound": false
     },
     {
      "id": "DFTCorrelation",
      "title": "Correlating with each basis function",
      "desc": "The digital frequency test checks every speed one by one to see which waves live inside.",
      "notes": "<ul>\n<li><b>Checking every speed:</b> For each frequency bin, multiply the signal by a cosine and sine wave and add up the scores.</li>\n<li><b>Bin zero:</b> The first bin just adds all samples together to measure the signal's steady up-or-down offset.</li>\n<li><b>Matching peaks:</b> Cosines show up in the real score, sines show up in the imaginary score, and mismatches stay tiny.</li>\n<li><b>Mirror image:</b> Past the halfway mark, the scores simply repeat as a mirror image of the first half.</li>\n</ul>",
      "dur": 53,
      "sound": false
     },
     {
      "id": "IDFTSynthesis",
      "title": "Rebuilding a signal with the IDFT",
      "desc": "Stacking the measured spinning waves back together rebuilds the original signal with zero leftovers.",
      "notes": "<ul>\n<li><b>Reverse the process:</b> Take each measured frequency score, scale its spinning wave, and add them all back together.</li>\n<li><b>Start with offset:</b> Bin zero lays down the flat baseline level before any wiggles are added.</li>\n<li><b>Pairs cancel out:</b> Each forward-spinning wave pairs with its backward mirror so the imaginary parts vanish, leaving real waves.</li>\n<li><b>Perfect match:</b> Once every active pair is added in, the curve lands right on top of the original signal.</li>\n</ul>",
      "dur": 30,
      "sound": false
     },
     {
      "id": "MagnitudeSpectrum",
      "title": "The magnitude spectrum, step by step",
      "desc": "Turn raw frequency math into a clean bar chart showing how loud each pitch really is.",
      "notes": "<ul>\n<li><b>Drop the mirror:</b> For real sounds, the top half of the bins just mirrors the bottom half with nothing new.</li>\n<li><b>Combine the halves:</b> Keep the first half, double the middle bins to merge their mirrored energy, and scale by length.</li>\n<li><b>Read the chart:</b> Each bar's position is its pitch in hertz, and its height is that tone's true loudness.</li>\n</ul>",
      "dur": 45,
      "sound": false
     },
     {
      "id": "FrequencyResolution",
      "title": "Window length vs frequency detail",
      "desc": "Longer audio chunks separate close pitches clearly, but blur exactly when sounds happen.",
      "notes": "<ul>\n<li><b>Short chunk:</b> A brief snapshot has wide frequency bins, so two close tones blur together into one lump.</li>\n<li><b>Longer chunk:</b> Stretch the snapshot longer and the bins tighten up, splitting the lump into two crisp peaks.</li>\n<li><b>The trade-off:</b> Sharp pitch detail requires a longer time window—you can never have ultra-sharp time and pitch together.</li>\n</ul>",
      "dur": 31,
      "sound": false
     },
     {
      "id": "FramingAndLeakage",
      "title": "Framing and spectral leakage",
      "desc": "Chopping a wave mid-cycle creates a sharp jump that smears fake frequencies everywhere unless you fade edges.",
      "notes": "<ul>\n<li><b>Clean loop:</b> Frequency math assumes your chunk loops forever—full cycles loop smoothly and give one clean spike.</li>\n<li><b>Mid-cycle cut:</b> Chop a wave mid-cycle and the loop jumps sharply, leaking fake energy into every neighboring bin.</li>\n<li><b>Fade the edges:</b> Multiplying by a smooth bell curve fades both ends to zero, removing the sudden jump.</li>\n<li><b>Small cost:</b> The fake side ripples drop way down, though the main peak gets slightly wider.</li>\n</ul>",
      "dur": 32,
      "sound": false
     },
     {
      "id": "STFTSpectrogram",
      "title": "The STFT and the spectrogram",
      "desc": "Slide a window across a sound and stack each slice's frequency chart into a live heatmap.",
      "notes": "<ul>\n<li><b>Slice by slice:</b> Grab a short chunk of sound, measure its frequencies, then hop forward and repeat.</li>\n<li><b>Reading the map:</b> Each slice becomes one vertical stripe—time runs left-to-right, pitch runs bottom-to-top, brightness means louder.</li>\n<li><b>Tracking changes:</b> A rising chirp draws a diagonal climbing line, while a brief steady tone appears only while it plays.</li>\n<li><b>🔊 Listen along:</b> Hear the slowed-down sound match the moving window as the rising sweep meets the steady note.</li>\n</ul>",
      "dur": 30,
      "sound": true
     },
     {
      "id": "FFTDivideAndConquer",
      "title": "The FFT, divide and conquer",
      "desc": "Split a big frequency job into tiny pairs, solve them easily, and merge back up fast.",
      "notes": "<ul>\n<li><b>Keep splitting:</b> Split the samples into evens and odds again and again until you only have single dots left.</li>\n<li><b>Merge upward:</b> Combine tiny pairs back together in a few neat stages using simple crisscross steps called butterflies.</li>\n<li><b>Why it matters:</b> Splitting slashes the math from 64 multiplies down to 12 here, and saves millions on long audio.</li>\n</ul>",
      "dur": 43,
      "sound": false
     },
     {
      "id": "TwiddleButterfly",
      "title": "Twiddle factors and the butterfly",
      "desc": "The fast frequency shortcut's core move: rotate one arrow, then add and subtract for two answers.",
      "notes": "<ul>\n<li><b>Spin the arrow:</b> A twiddle factor (a tiny rotation) simply turns the odd-side arrow to a new angle on the circle.</li>\n<li><b>Add and subtract:</b> Add the turned arrow to the even arrow for one output, and subtract it for the other.</li>\n<li><b>Two for one:</b> One rotation unlocks two answers at once, which is why the fast method beats the slow one.</li>\n</ul>",
      "dur": 23,
      "sound": false
     }
    ]
   },
   {
    "id": "filters",
    "name": "Filters",
    "blurb": "Shaping sound by keeping the pitches you want and turning down the rest.",
    "items": [
     {
      "id": "FilterBandforms",
      "title": "Filter types",
      "desc": "The four basic ways a filter carves up pitches, plus the zones where real filters transition.",
      "notes": "<ul>\n<li><b>Four main shapes:</b> Low-pass keeps bass, high-pass keeps treble, band-pass keeps one middle slice, and band-stop cuts one slice.</li>\n<li><b>No instant cliffs:</b> Real filters have a pass zone, a sloped fade-out zone, and a quiet blocked zone.</li>\n<li><b>Tiny waves:</b> Some filter designs trade a small bumpy ripple in the curve to get a steeper drop-off.</li>\n</ul>",
      "dur": 33,
      "sound": false
     },
     {
      "id": "RollOffOrder",
      "title": "Roll-off rate and filter order",
      "desc": "Higher-order filters drop unwanted pitches much more steeply after the cutoff point.",
      "notes": "<ul>\n<li><b>First order:</b> Drops gently—every time the pitch doubles past the cutoff, volume falls by another 6 decibels.</li>\n<li><b>Higher orders:</b> Second order drops twice as fast (12 decibels per doubling), and fourth order drops four times as fast.</li>\n<li><b>Worked example:</b> A third-order filter drops 18 decibels per doubling, so three doublings past cutoff is 54 decibels quieter.</li>\n</ul>",
      "dur": 24,
      "sound": false
     },
     {
      "id": "RCFilterSine",
      "title": "RC low-pass",
      "desc": "As a tone's pitch sweeps higher, a simple low-pass circuit shrinks it and slows it down.",
      "notes": "<ul>\n<li><b>Low pitch:</b> At low frequencies the wave sails straight through, so orange output sits right on top of blue input.</li>\n<li><b>At the cutoff:</b> As pitch climbs, the output shrinks and falls behind in time, reaching about 70 percent height at cutoff.</li>\n<li><b>High pitch:</b> Above cutoff, higher pitches get drained away fast, getting quieter while lagging up to a quarter-cycle behind.</li>\n</ul>",
      "dur": 19,
      "sound": false
     },
     {
      "id": "FIRTappedDelayLine",
      "title": "The FIR filter, sample by sample",
      "desc": "A simple digital filter remembers recent samples, multiplies each by a weight, and adds them up.",
      "notes": "<ul>\n<li><b>Shift along:</b> Each new input number slides into a short memory row, pushing older samples one slot to the right.</li>\n<li><b>Weight and sum:</b> Multiply each stored sample by its fixed weight and add them together to produce the next output.</li>\n<li><b>Same as convolution:</b> Repeating this for every sample gives the exact same result as sliding-window convolution.</li>\n</ul>",
      "dur": 44,
      "sound": false
     },
     {
      "id": "MovingAverageSmoothing",
      "title": "Smoothing with a moving average",
      "desc": "Averaging a sliding handful of samples wipes out jittery noise while keeping the smooth trend.",
      "notes": "<ul>\n<li><b>Sliding average:</b> The window grabs the latest four samples, averages them into one clean dot, then slides forward.</li>\n<li><b>Noise fades out:</b> Fast up-and-down jitters cancel each other out, while the slow underlying wave survives cleanly.</li>\n<li><b>The trade-off:</b> Averaging more samples makes the line even smoother, but adds delay and blurs sharp sudden jumps.</li>\n</ul>",
      "dur": 36,
      "sound": false
     },
     {
      "id": "MovingAverageResponse",
      "title": "Moving average frequency response",
      "desc": "Two spinning arrows show why averaging two neighboring samples keeps bass and silences top treble.",
      "notes": "<ul>\n<li><b>At zero pitch:</b> Both half-length arrows point the same way and add up to full volume.</li>\n<li><b>As pitch climbs:</b> The second arrow swings away from the first, so their combined length shrinks steadily.</li>\n<li><b>At max pitch:</b> The two arrows point dead opposite and cancel completely, silencing the highest possible frequency.</li>\n<li><b>Steady delay:</b> Every pitch gets delayed by the exact same half-sample, keeping wave shapes neatly aligned.</li>\n</ul>",
      "dur": 26,
      "sound": false
     },
     {
      "id": "ZPlaneFrequencyResponse",
      "title": "Frequency response from the z-plane",
      "desc": "Walk around a circle and measure the distance to a zero point to trace a filter's loudness.",
      "notes": "<ul>\n<li><b>Walk the circle:</b> Start on the right at zero pitch and walk counterclockwise around the circle as pitch rises.</li>\n<li><b>Distance is loudness:</b> The filter's volume is simply how far you are from the zero mark on the left side.</li>\n<li><b>Hitting silence:</b> Reach the halfway pitch at the left edge and distance hits zero—that frequency is completely silenced.</li>\n<li><b>Looping around:</b> Keep walking past halfway and you repeat lower pitches, which is why only the top half matters.</li>\n</ul>",
      "dur": 27,
      "sound": false
     },
     {
      "id": "BrickWallToSinc",
      "title": "The ideal low-pass filter is a sinc",
      "desc": "A razor-sharp cutoff wall in frequency requires an endless rippling wave in time.",
      "notes": "<ul>\n<li><b>Brick-wall dream:</b> An ideal low-pass filter passes everything below the cutoff cleanly and kills everything above instantly.</li>\n<li><b>The ripple shape:</b> Its time shape is a tall center peak with ripples fading out on both sides—narrower cutoff means wider ripples.</li>\n<li><b>Real-world catch:</b> Those ripples stretch forever into the past and future, so a real computer can never run it directly.</li>\n<li><b>Practical fix:</b> Chop the ripples to a manageable length and shift them forward so the filter can run live.</li>\n</ul>",
      "dur": 26,
      "sound": false
     },
     {
      "id": "TruncationAndGibbs",
      "title": "Truncation and the Gibbs phenomenon",
      "desc": "Hard-chopping an ideal filter always leaves a stubborn nine-percent bump right at the cutoff edge.",
      "notes": "<ul>\n<li><b>Chopping creates ripples:</b> Snip off the filter's endless tails and wavy overshoots immediately appear near the cutoff cliff.</li>\n<li><b>Longer doesn't shrink it:</b> Keeping more samples makes the bump skinnier, but its peak stays stuck at about nine percent tall.</li>\n<li><b>Better fix:</b> Instead of a hard chop, fade the filter's ends smoothly to zero to calm those ripples down.</li>\n</ul>",
      "dur": 27,
      "sound": false
     },
     {
      "id": "WindowingTheSinc",
      "title": "Windowing the sinc",
      "desc": "Fading a filter's ends with different smooth curves trades cutoff sharpness for quieter blocked frequencies.",
      "notes": "<ul>\n<li><b>Soften the edges:</b> Multiply the rippling filter by four different fade-out curves, from a hard chop to gentle bells.</li>\n<li><b>Quieter stop zone:</b> Smoother fade curves push unwanted high-frequency leaks way further down into silence.</li>\n<li><b>Wider slope:</b> The catch is a gentler, wider slope between kept and blocked pitches—you always trade sharpness for quietness.</li>\n</ul>",
      "dur": 31,
      "sound": false
     },
     {
      "id": "IIRImpulseResponse",
      "title": "An IIR impulse response",
      "desc": "Feeding half the output back into the filter makes a single tap ring out forever.",
      "notes": "<ul>\n<li><b>One sharp tap:</b> Send a single spike into a filter that blends half the new input with half its last output.</li>\n<li><b>Echoes keep going:</b> Even after the input drops to zero, feeding back half the previous output keeps producing smaller dots.</li>\n<li><b>Infinite tail:</b> Each step cuts the level in half, shrinking toward zero forever—that's why it's an infinite-response filter.</li>\n</ul>",
      "dur": 34,
      "sound": false
     },
     {
      "id": "DirectFormIStates",
      "title": "Direct Form I state variables",
      "desc": "Watch a compact digital filter shuffle just four memory slots to compute every new output.",
      "notes": "<ul>\n<li><b>Compute the output:</b> Each step combines the fresh input with four stored numbers from recent inputs and outputs.</li>\n<li><b>Shuffle memory:</b> Right after computing the output, old values slide back one slot and the newest input and output take over.</li>\n<li><b>Watch it draw:</b> Repeating this tiny loop traces out the filter's full ringing response on the right.</li>\n<li><b>Tiny footprint:</b> Remembering just four numbers between samples is all the memory this entire filter needs.</li>\n</ul>",
      "dur": 83,
      "sound": false
     },
     {
      "id": "BiquadCookbook",
      "title": "Cookbook biquads",
      "desc": "Turn cutoff, sharpness, and boost knobs to reshape everyday studio low-pass and EQ filters live.",
      "notes": "<ul>\n<li><b>Low-pass knob:</b> Slide the cutoff to move where treble rolls off, and turn up sharpness to create a resonant peak.</li>\n<li><b>Peaking EQ:</b> Boost or cut one chosen pitch band, using sharpness to make the bump narrow or wide.</li>\n<li><b>🔊 Filter sweep:</b> Hear a buzzy sawtooth brighten dramatically as the resonant low-pass cutoff sweeps upward.</li>\n<li><b>🔊 Finding problem tones:</b> Hear a boosted narrow peak sweep across noise—the classic trick engineers use to hunt harsh frequencies.</li>\n</ul>",
      "dur": 52,
      "sound": true
     },
     {
      "id": "CorrectiveEQ",
      "title": "Correcting a response with EQ",
      "desc": "Measure a speaker's uneven tone without room echoes, then apply its upside-down curve to flatten it.",
      "notes": "<ul>\n<li><b>Cut out room echoes:</b> Trim the measurement to just the first brief moments so wall reflections don't fool the speaker test.</li>\n<li><b>Flip the curve:</b> Build an equalizer curve that boosts where the speaker dips and cuts where the speaker peaks.</li>\n<li><b>Flat result:</b> Stack the speaker and its upside-down fix together, and their bumps cancel into a clean flat line.</li>\n</ul>",
      "dur": 26,
      "sound": false
     }
    ]
   }
  ]
 },
 {
  "area": "Effects and synthesis",
  "topics": [
   {
    "id": "synthesis",
    "name": "Synthesis and modulation",
    "blurb": "How synths build and shape new sounds from simple waves and motion.",
    "items": [
     {
      "id": "AdditiveSawtooth",
      "title": "Building a sawtooth from harmonics",
      "desc": "Stack pure sine waves one by one to build a bright, buzzy sawtooth wave.",
      "notes": "<ul>\n<li><b>Start simple:</b> One pure wave gives a smooth, plain tone at the main pitch.</li>\n<li><b>Stack more waves:</b> Adding higher waves sharpens the corners and makes the sound brighter.</li>\n<li><b>Tiny edge ripple:</b> A small wiggle stays at each sharp jump, no matter how many waves you add.</li>\n<li><b>Why it matters:</b> Building sounds wave by wave works, but controlling dozens of waves live is impractical.</li>\n</ul>",
      "dur": 33,
      "sound": true
     },
     {
      "id": "SubtractiveSynth",
      "title": "Shaping a sawtooth with a filter",
      "desc": "Start with a bright, buzzy wave and carve away highs with a moving filter.",
      "notes": "<ul>\n<li><b>Start bright:</b> A sawtooth wave is packed with high tones, making it great raw material.</li>\n<li><b>Carve away highs:</b> A low-pass filter cuts upper tones, turning a harsh buzz into a mellow sound.</li>\n<li><b>Add motion:</b> A slow wiggle wave sweeps the filter back and forth for a classic wah sound.</li>\n</ul>",
      "dur": 42,
      "sound": true
     },
     {
      "id": "ADSREnvelope",
      "title": "The ADSR envelope",
      "desc": "Shape how a note fades in, holds steady, and fades out over time.",
      "notes": "<ul>\n<li><b>Attack:</b> Fast attack makes a sharp pluck; slow attack creates a gentle fade-in.</li>\n<li><b>Decay and sustain:</b> The note drops from its peak and sits at the held volume level.</li>\n<li><b>Release:</b> After you let go of the key, a longer release leaves a lingering tail.</li>\n<li><b>Why it matters:</b> Multiplying a steady wave by this shape turns a flat hum into a real note.</li>\n</ul>",
      "dur": 33,
      "sound": true
     },
     {
      "id": "SynthVoiceStages",
      "title": "One note through the voice",
      "desc": "Follow one synth note step by step through wave, filter, volume, and gentle drive.",
      "notes": "<ul>\n<li><b>Raw wave (A):</b> The note starts as a full, bright sawtooth wave with no shaping yet.</li>\n<li><b>Filter shape (B):</b> A fast-closing filter makes the note start bright and quickly turn warm and round.</li>\n<li><b>Volume shape (C):</b> A second shaper controls loudness, giving a quick start, steady hold, and smooth fade.</li>\n<li><b>Soft grit (D):</b> Gentle clipping squashes the loud start for extra edge while leaving the quiet tail clean.</li>\n</ul>",
      "dur": 37,
      "sound": true
     },
     {
      "id": "AMandRingMod",
      "title": "Ring and amplitude modulation in action",
      "desc": "Multiply one wave by another to create pulsing volume swells or metallic bell tones.",
      "notes": "<ul>\n<li><b>Ring modulation:</b> Multiplying two waves flips the signal upside down when the second wave goes negative.</li>\n<li><b>New tones:</b> The original pitch vanishes and splits into two new side tones; fast speeds sound clangy.</li>\n<li><b>Amplitude modulation:</b> Lifting the second wave above zero stops the flips, keeping the original pitch intact.</li>\n<li><b>Depth control:</b> Smaller swings make a gentle volume pulse, just like a guitar tremolo pedal.</li>\n</ul>",
      "dur": 38,
      "sound": true
     },
     {
      "id": "FMSynthesis",
      "title": "FM synthesis in action",
      "desc": "Wiggle one wave's pitch with another to turn a plain tone into metallic chimes.",
      "notes": "<ul>\n<li><b>Pitch wiggle:</b> One wave sets the main pitch while a second wave rapidly wobbles it.</li>\n<li><b>Growing side tones:</b> Turning up the wobble amount spreads energy into new tones around the main pitch.</li>\n<li><b>What you hear:</b> As the wobble deepens, the same pitch gets brighter, richer, and more metallic.</li>\n</ul>",
      "dur": 31,
      "sound": true
     },
     {
      "id": "FMSynthesisChain",
      "title": "FM: signals and sidebands",
      "desc": "Watch a wave stretch and squeeze as its pitch wobbles, creating bright extra tones.",
      "notes": "<ul>\n<li><b>Visible squeeze:</b> When the wobble wave goes high, the output bunches up; when low, it stretches out.</li>\n<li><b>Spreading tones:</b> At audible speeds, turning up the wobble spawns extra tones spaced evenly around the pitch.</li>\n<li><b>Shifting energy:</b> As the wobble grows, energy leaves the original wave and builds a bright, complex sound.</li>\n</ul>",
      "dur": 33,
      "sound": true
     },
     {
      "id": "PanLaws",
      "title": "Comparing the pan laws",
      "desc": "Compare four ways mixers balance left and right volume so panned sounds stay even.",
      "notes": "<ul>\n<li><b>Linear pan:</b> Splitting volume evenly makes a sound dip noticeably quieter as it crosses the middle.</li>\n<li><b>Constant power:</b> Curved volume laws boost the middle slightly so loudness stays steady all the way across.</li>\n<li><b>Middle ground:</b> The minus 4.5 dB curve adds a tiny center dip so mono mixes stay balanced.</li>\n<li><b>What you hear:</b> Listen as the sound sweeps left to right: linear dips, while constant power stays even.</li>\n</ul>",
      "dur": 33,
      "sound": true
     }
    ]
   },
   {
    "id": "distortion",
    "name": "Distortion and virtual analogue",
    "blurb": "How audio effects bend waves to add warmth, grit, and crunch.",
    "items": [
     {
      "id": "Intermodulation",
      "title": "Sum and difference tones",
      "desc": "Distorting two notes together creates extra clashing tones that do not fit the chord.",
      "notes": "<ul>\n<li><b>Two notes in:</b> Sending a two-note chord through a clipper adds normal upper tones for each note.</li>\n<li><b>Extra clash:</b> The clipper also mixes the two notes together, creating brand-new pitches outside the chord.</li>\n<li><b>Why it matters:</b> Those off-key extra tones make distorted chords muddy, which is why rock uses simple power chords.</li>\n</ul>",
      "dur": 23,
      "sound": true
     },
     {
      "id": "Waveshaping",
      "title": "Waveshaping",
      "desc": "Bend a smooth wave with three clipping shapes to hear how each adds different grit.",
      "notes": "<ul>\n<li><b>Hard clip:</b> Chopping the wave flat creates sharp corners and loud, buzzy odd-numbered overtones.</li>\n<li><b>Soft clip:</b> Rounding the tops smoothly keeps the high overtones gentler and less harsh.</li>\n<li><b>Uneven clip:</b> Squashing the top and bottom differently adds even-numbered overtones for a warm, tube-like tone.</li>\n<li><b>What you hear:</b> Hear the same guitar note run through each shape to compare harsh, smooth, and warm grit.</li>\n</ul>",
      "dur": 48,
      "sound": true
     },
     {
      "id": "DistortionAliasing",
      "title": "Distortion harmonics folding back",
      "desc": "Digital distortion can bounce ultra-high tones back down as ugly noise unless you oversample.",
      "notes": "<ul>\n<li><b>Too high to capture:</b> Clipping creates super-high tones that exceed the digital sample rate's top limit.</li>\n<li><b>Folding back:</b> Those extra-high tones bounce back into audible range as harsh, out-of-tune digital noise.</li>\n<li><b>The fix:</b> Temporarily boosting the sample rate four times gives room to filter out highs before shrinking back.</li>\n<li><b>What you hear:</b> Without the fix, weird ghost tones slide downward as the note rises; oversampling removes them.</li>\n</ul>",
      "dur": 26,
      "sound": true
     },
     {
      "id": "BitCrusher",
      "title": "Bit crushing in action",
      "desc": "Snap a smooth wave onto fewer volume steps to create gritty, retro lo-fi crunch.",
      "notes": "<ul>\n<li><b>Rounding to a grid:</b> Bit crushing forces every point on a smooth wave onto a blocky staircase.</li>\n<li><b>Fewer steps:</b> Dropping the number of steps makes the staircase jagged and turns rounding errors into grit.</li>\n<li><b>Extreme crush:</b> With only three levels left, quiet details disappear and the sound turns harsh and 8-bit.</li>\n</ul>",
      "dur": 23,
      "sound": true
     },
     {
      "id": "DistortionChain",
      "title": "Inside a distortion effect",
      "desc": "Trace a guitar note through boost, clipping, tone control, and volume matching.",
      "notes": "<ul>\n<li><b>Boost and squash (A–C):</b> Drive pushes the clean note past the limit so soft clipping flattens its peaks.</li>\n<li><b>Smooth and match (D–E):</b> A tone filter tames harsh highs, and output gain matches the original loudness.</li>\n<li><b>Three shapes compared:</b> Hard clipping sounds sharp, soft clipping stays smoother, and uneven clipping adds warm even overtones.</li>\n</ul>",
      "dur": 63,
      "sound": true
     },
     {
      "id": "OversampledDistortion",
      "title": "Oversampling a distortion effect",
      "desc": "Run distortion at eight times the speed, filter out junk highs, then slow back down.",
      "notes": "<ul>\n<li><b>Normal rate problem:</b> Clipping at normal CD speed creates ultra-high tones that bounce back as red noise spikes.</li>\n<li><b>Eight-times headroom:</b> Boosting the speed eight times pushes those extra tones way up where a filter safely removes them.</li>\n<li><b>What you hear:</b> Hear the rising note: unfixed distortion adds downward-sliding junk tones, while oversampling stays clean.</li>\n</ul>",
      "dur": 28,
      "sound": true
     },
     {
      "id": "RCDiscretisation",
      "title": "Discretising the RC filter",
      "desc": "Compare two ways to turn a real analog filter circuit into digital computer math.",
      "notes": "<ul>\n<li><b>Same step response:</b> Both digital methods match the real circuit's jump in time almost identically.</li>\n<li><b>High-frequency twist:</b> One method (backward Euler) flattens near the top; the other (bilinear) squashes all highs down.</li>\n<li><b>Pre-warping fix:</b> Tweaking the bilinear tuning locks the exact cutoff frequency right onto the real analog circuit.</li>\n</ul>",
      "dur": 35,
      "sound": false
     },
     {
      "id": "DiodeClipperNewton",
      "title": "Solving the diode clipper",
      "desc": "Use fast repeated guesses to copy how a real guitar-pedal diode circuit clips sound.",
      "notes": "<ul>\n<li><b>Stuck equation:</b> In a real diode circuit, the output depends on itself, so simple math cannot solve it directly.</li>\n<li><b>Smart guessing:</b> Newton's method follows the curve's slope to zero in on the exact answer in a few steps.</li>\n<li><b>Real pedal tone:</b> Solving this for every audio sample recreates the circuit's smooth, rounded distortion on a guitar note.</li>\n</ul>",
      "dur": 36,
      "sound": true
     }
    ]
   },
   {
    "id": "dynamics",
    "name": "Dynamics",
    "blurb": "How tools track loudness and automatically tame loud peaks.",
    "items": [
     {
      "id": "EnvelopeFollowers",
      "title": "Three envelope followers compared",
      "desc": "Compare three ways a computer tracks a sound's overall loudness as it jumps and drops.",
      "notes": "<ul>\n<li><b>Smooth peak (orange):</b> Tracks loudness gently with no wiggle, but reacts too slowly to catch sudden jumps.</li>\n<li><b>Fast peak (green):</b> Jumps instantly to every loud peak and falls slowly, catching hits at the cost of slight ripple.</li>\n<li><b>Average power (blue):</b> Measures average loudness over a short window, sitting lower to match how ears hear volume.</li>\n<li><b>Why it matters:</b> Fast followers protect against sudden spikes, while smooth averages are better for loudness meters.</li>\n</ul>",
      "dur": 21,
      "sound": false
     },
     {
      "id": "CompressionCurve",
      "title": "Threshold, ratio and knee",
      "desc": "See how threshold, ratio, and knee control when and how hard a compressor turns down volume.",
      "notes": "<ul>\n<li><b>Threshold:</b> Sets the loudness line where compression starts; quiet sounds below it pass through untouched.</li>\n<li><b>Ratio:</b> Controls how hard loud sounds get squashed; cranking it all the way creates a brick-wall limiter.</li>\n<li><b>Soft knee:</b> Rounds off the bend at the threshold so volume reduction eases in smoothly instead of snapping.</li>\n</ul>",
      "dur": 28,
      "sound": false
     },
     {
      "id": "CompressorChain",
      "title": "Inside a compressor",
      "desc": "Watch a drum loop get measured, smoothed, and squashed to sound punchier and more even.",
      "notes": "<ul>\n<li><b>Spot the hits (A–B):</b> The compressor measures the drum loop's loudness and flags peaks crossing the red threshold line.</li>\n<li><b>Smooth the dip (C–D):</b> Attack turns loud hits down fast, while release brings volume back up smoothly without distortion.</li>\n<li><b>Even it out (E):</b> Makeup volume lifts the whole track so quiet hi-hats rise while loud drums stay controlled.</li>\n<li><b>What you hear:</b> At the same peak level, the compressed drums sound fuller, tighter, and louder overall.</li>\n</ul>",
      "dur": 46,
      "sound": true
     }
    ]
   },
   {
    "id": "delay",
    "name": "Delay effects",
    "blurb": "How delaying and mixing a sound creates echoes, rings, and swooshing effects.",
    "items": [
     {
      "id": "CombFilters",
      "title": "FIR and IIR combs, seen and heard",
      "desc": "Mixing a sound with a delayed copy makes hollow tones, metallic rings, or echoes.",
      "notes": "<ul><li><b>One-shot delay:</b> Adding one delayed copy carves comb-like dips and peaks across the tone.</li><li><b>Looping delay:</b> Feeding the output back creates endless fading echoes and sharp, ringing peaks.</li><li><b>Short vs long:</b> Tiny delays sound hollow or metallic, while long delays sound like clear echoes.</li></ul>",
      "dur": 37,
      "sound": true
     },
     {
      "id": "CircularBuffer",
      "title": "Pointers round a circular buffer",
      "desc": "Two markers chase each other around a ring of memory slots to delay audio.",
      "notes": "<ul><li><b>Memory ring:</b> New sound samples fill slots in a circle and wrap back to the start.</li><li><b>Green writes, orange reads:</b> The read marker stays three steps behind, playing older sound out.</li><li><b>Why it matters:</b> Audio never shifts in memory, so short and long delays cost the same.</li></ul>",
      "dur": 24,
      "sound": false
     },
     {
      "id": "ModulatedDelayLine",
      "title": "A sweeping delay shifts pitch",
      "desc": "Sliding the read marker closer to the write marker speeds up and raises pitch.",
      "notes": "<ul><li><b>Chasing marker:</b> As the red read marker catches up to green, it plays sound faster.</li><li><b>Pitch shift:</b> Reading faster than real time raises the note, just like a passing siren.</li><li><b>The jump:</b> The delay cannot shrink forever, so snapping back to the start makes a click.</li><li><b>What you hear:</b> A steady tone shifted up, interrupted by regular clicks at every snap.</li></ul>",
      "dur": 34,
      "sound": true
     },
     {
      "id": "FlangerChain",
      "title": "Inside a flanger and chorus",
      "desc": "Gently sweeping a short delay back and forth creates a jet-plane whoosh or shimmer.",
      "notes": "<ul><li><b>Flanger sweep:</b> A slow wave slides a tiny delay back and forth between two points.</li><li><b>Moving notches:</b> As the delay changes, comb-like dips slide up and down, making a whoosh.</li><li><b>Chorus effect:</b> Using a slightly longer, gentler delay adds pitch wobble like multiple players together.</li></ul>",
      "dur": 30,
      "sound": true
     }
    ]
   },
   {
    "id": "reverb",
    "name": "Reverb",
    "blurb": "How rooms bounce sound around and how computers recreate that natural space.",
    "items": [
     {
      "id": "RoomImpulseResponse",
      "title": "Where reverb comes from",
      "desc": "Sound bouncing off room walls creates a crowd of fading echoes called reverb.",
      "notes": "<ul><li><b>Mirrored rooms:</b> Each wall bounce acts like a copy of the sound in a mirror room.</li><li><b>Early bounces:</b> First comes the direct sound, then a few clear bounces that show room size.</li><li><b>Dense tail:</b> Later bounces overlap faster and grow quieter, blending into a smooth, fading wash.</li><li><b>What you hear:</b> A dry drum and notes placed inside a virtual room with natural decay.</li></ul>",
      "dur": 46,
      "sound": true
     },
     {
      "id": "ImageSourceIR",
      "title": "Building the IR with image sources",
      "desc": "Mirroring a sound source across each wall maps out every bounce's delay and volume.",
      "notes": "<ul><li><b>Straight-line trick:</b> A wall bounce travels the exact same distance as a mirrored copy straight through.</li><li><b>Delay and loudness:</b> Farther mirror copies arrive later and sound quieter than closer ones.</li><li><b>Room fingerprint:</b> Collecting every direct and mirrored spike builds the room's complete echo map.</li></ul>",
      "dur": 27,
      "sound": false
     },
     {
      "id": "ConvolutionReverbPipeline",
      "title": "The convolution reverb pipeline",
      "desc": "Applying a recorded room echo to dry audio makes it sound recorded there.",
      "notes": "<ul><li><b>Room fingerprint:</b> A room's echo map captures how it smears and colors any dry sound.</li><li><b>Blending the two:</b> Every tiny moment of dry audio gets stamped with the room's full echo.</li><li><b>Tracking the tail:</b> Frequency views show which tones ring out and how fast each fades away.</li><li><b>What you hear:</b> Dry hits transformed instantly into a full, echoing room recording.</li></ul>",
      "dur": 41,
      "sound": true
     },
     {
      "id": "RT60Control",
      "title": "Controlling RT₆₀",
      "desc": "Multiplying a room's echo map by a smooth fade makes reverb shorter or longer.",
      "notes": "<ul><li><b>Fading faster:</b> Multiplying the echo map by a downward fade cuts the reverb tail short.</li><li><b>Same room feel:</b> The room keeps its character, only dying away sooner than the original.</li><li><b>Stretching longer:</b> Multiplying by a gentle upward ramp lengthens the tail, unless it grows too fast.</li></ul>",
      "dur": 79,
      "sound": true
     },
     {
      "id": "CombFilterEchoes",
      "title": "Echoes from a comb filter",
      "desc": "A single pulse looping inside a delay shrinks each lap to make fading echoes.",
      "notes": "<ul><li><b>Looping pulse:</b> One click circles the delay loop, coming out slightly quieter on every lap.</li><li><b>Setting the tail:</b> Choosing how much volume drops each lap sets how long the echoes last.</li><li><b>Why it matters:</b> Simple math lets you pick the exact feedback level for any fade time.</li></ul>",
      "dur": 44,
      "sound": false
     },
     {
      "id": "CombVsAllpass",
      "title": "Comb vs all-pass",
      "desc": "Unlike a ringing comb filter, an all-pass filter adds echoes without coloring the tone.",
      "notes": "<ul><li><b>Same spacing:</b> Both filters on screen produce echoes spaced by the exact same gap.</li><li><b>Comb coloring:</b> Turning up the comb filter builds sharp frequency peaks that sound metallic.</li><li><b>Flat all-pass:</b> The all-pass keeps every frequency equally loud, adding smooth echo density without ringing.</li></ul>",
      "dur": 18,
      "sound": false
     },
     {
      "id": "SchroederDensity",
      "title": "Building echo density",
      "desc": "Stacking mismatched delay loops and colorless filters turns metallic flutter into smooth reverb.",
      "notes": "<ul><li><b>Mismatched loops:</b> Four parallel delays use uneven lengths so their echoes rarely land together.</li><li><b>Extra thickness:</b> Feeding those into two colorless filters multiplies the echoes without adding metallic rings.</li><li><b>What you hear:</b> One delay flutters harshly, while all six combined blend into a smooth reverb.</li></ul>",
      "dur": 28,
      "sound": true
     },
     {
      "id": "FDNMixing",
      "title": "FDN mixing",
      "desc": "Cross-mixing four delay lines spreads echoes rapidly without losing or blowing up energy.",
      "notes": "<ul><li><b>Cross-mixing grid:</b> A mixer blends all four delay lines into each other on every pass.</li><li><b>Energy stays balanced:</b> The mixer never boosts or cuts total volume, so fade knobs control decay.</li><li><b>Natural buildup:</b> Echoes start sparse and quickly grow dense, matching how real rooms behave.</li></ul>",
      "dur": 32,
      "sound": false
     },
     {
      "id": "FDNSignalFlow",
      "title": "Following an impulse through an FDN",
      "desc": "Watch one single click bounce through four cross-mixed delays and multiply into rich reverb.",
      "notes": "<ul><li><b>One click enters:</b> The splitter sends the click into four uneven delay loops linked by a mixer.</li><li><b>Echoes multiply:</b> Every returning echo gets spread across all four lines, rapidly thickening the tail.</li><li><b>Clean steady fade:</b> Total energy drops in a straight line because only the loop volume knobs fade it.</li><li><b>What you hear:</b> Dry audio turns into a lush, natural-sounding room tail with less metallic ring.</li></ul>",
      "dur": 143,
      "sound": true
     }
    ]
   },
   {
    "id": "pitch",
    "name": "Pitch and time",
    "blurb": "How to detect a note's pitch and change speed or pitch separately.",
    "items": [
     {
      "id": "ZeroCrossingRate",
      "title": "Counting zero crossings",
      "desc": "Counting how often a wave crosses zero finds simple pitches, but complex tones fool it.",
      "notes": "<ul><li><b>Simple waves work:</b> A pure tone crosses the center line twice per cycle, making pitch easy.</li><li><b>Overtones break it:</b> Adding extra higher ripples creates extra crossings, tricking the count way too high.</li><li><b>Better approach:</b> Instead of counting crossings, look for where the whole wave shape repeats.</li></ul>",
      "dur": 35,
      "sound": false
     },
     {
      "id": "Autocorrelation",
      "title": "Finding the period by autocorrelation",
      "desc": "Sliding a copy of a wave past itself reveals its pitch when shapes align.",
      "notes": "<ul><li><b>Slide and compare:</b> A delayed copy slides over the original wave, scoring how well they match.</li><li><b>Peak means match:</b> When the repeating shape lines up perfectly, the match graph jumps to a peak.</li><li><b>Why it works:</b> The first big peak gives the true pitch, even with messy extra overtones.</li></ul>",
      "dur": 29,
      "sound": false
     },
     {
      "id": "HarmonicProductSpectrum",
      "title": "Lining up the harmonics",
      "desc": "Squashing a sound's frequency chart stacks its overtones right onto the true main pitch.",
      "notes": "<ul><li><b>Hidden main note:</b> Sometimes a sound's lowest true pitch is quieter than its higher overtones.</li><li><b>Squash and stack:</b> Shrinking the frequency chart by two, three, and four lines every overtone up.</li><li><b>Multiply to win:</b> Multiplying the stacked charts cancels noise and leaves one tall spike at the pitch.</li></ul>",
      "dur": 40,
      "sound": false
     },
     {
      "id": "PitchShiftByResampling",
      "title": "Hearing a resampled pitch shift",
      "desc": "Speeding up or slowing down a note always changes its pitch and length together.",
      "notes": "<ul><li><b>Higher means shorter:</b> Raising a plucked note squeezes its length and spreads its tones higher.</li><li><b>Lower means longer:</b> Dropping the note an octave stretches it to twice its original length.</li><li><b>The catch:</b> Simple speed changes tie pitch and time together, so you cannot adjust one alone.</li></ul>",
      "dur": 29,
      "sound": true
     },
     {
      "id": "Resampling",
      "title": "Pitch shifting by resampling",
      "desc": "Dropping every other sample and playing at normal speed doubles pitch and halves length.",
      "notes": "<ul><li><b>Drop half:</b> Keeping only every second sample cuts the total number of sound points in half.</li><li><b>Play normal speed:</b> Playing those fewer points at the original rate squashes the wave twice as tight.</li><li><b>What you hear:</b> A plucked note jumps one octave higher and finishes in half the time.</li></ul>",
      "dur": 28,
      "sound": true
     },
     {
      "id": "PitchShiftSpectrum",
      "title": "What pitch shifting does to the spectrum",
      "desc": "Shifting a note's pitch multiplies every one of its overtones by the same amount.",
      "notes": "<ul><li><b>Scaling together:</b> Raising the pitch squeezes the wave and spreads all its tone spikes evenly outward.</li><li><b>Dropping down:</b> Lowering the pitch stretches the wave and pulls all the tone spikes closer together.</li><li><b>What you hear:</b> The same tone played original, up a fifth, up an octave, and down an octave.</li></ul>",
      "dur": 35,
      "sound": true
     },
     {
      "id": "TimeStretchVsPlaybackSpeed",
      "title": "Time stretching vs playback speed",
      "desc": "Time stretching slows down events while keeping the same pitch; slow playback lowers both.",
      "notes": "<ul><li><b>Top vs bottom:</b> Both clips get longer, yet the waves inside behave in completely different ways.</li><li><b>Time stretch:</b> Spaces out the bursts while keeping the inner wiggles at the exact same speed.</li><li><b>Playback speed:</b> Stretches the inner wiggles too, making the sound drop lower like slowing tape.</li><li><b>What you hear:</b> A melody stretched cleanly, then slowed down so it drags both slower and lower.</li></ul>",
      "dur": 36,
      "sound": true
     },
     {
      "id": "TwoTapCrossfade",
      "title": "Crossfading two delay lines",
      "desc": "Fading smoothly between two staggered delay lines hides the clicks from a pitch shifter.",
      "notes": "<ul><li><b>Two staggered lines:</b> While one delay line snaps back, the second sits smoothly in the middle.</li><li><b>Smooth handoff:</b> Volume fades to zero right at each snap, so you never hear the jump.</li><li><b>Steady loudness:</b> The two fades balance each other so the overall sound volume stays flat.</li><li><b>What you hear:</b> Clicking disappears, leaving only a slight shimmer where the two delayed copies blend.</li></ul>",
      "dur": 39,
      "sound": true
     },
     {
      "id": "OverlapAddTimeStretch",
      "title": "Overlap-add and the phase vocoder",
      "desc": "Chopping audio into slices and spreading them stretches time, but misaligned waves cause glitches.",
      "notes": "<ul><li><b>Slice and spread:</b> Cut short overlapping pieces of sound and space them farther apart to stretch time.</li><li><b>Same pitch, messy joins:</b> Each slice keeps its pitch, yet waves clash where stretched slices overlap.</li><li><b>The fix:</b> A phase vocoder (wave-aligning stretcher) adjusts each slice's timing so overlaps line up cleanly.</li></ul>",
      "dur": 36,
      "sound": false
     },
     {
      "id": "PhaseVocoderSpeed",
      "title": "Measure the speed, then keep turning",
      "desc": "Tracking how fast each tone spins lets you stretch audio smoothly without glitchy joins.",
      "notes": "<ul><li><b>Clock-hand trick:</b> Each frequency spins like a clock hand, seen only once per frame like a strobe.</li><li><b>Measure and continue:</b> Find each hand's true spin speed, then keep turning it smoothly across wider gaps.</li><li><b>Clean vs glitchy:</b> Plain stretching warbles and breaks tones, while smooth spinning keeps voices clear and natural.</li><li><b>Weak spot:</b> Sharp drum hits still get slightly smeared, and breaking the spin makes robot or whisper voices.</li></ul>",
      "dur": 156,
      "sound": true
     },
     {
      "id": "PhaseVocoderPhase",
      "title": "Keeping the phases coherent",
      "desc": "Tracking missed full spins lets a time stretcher keep every frequency's wave aligned smoothly.",
      "notes": "<ul><li><b>Hidden full turns:</b> Between frames, a frequency's clock hand makes full spins that snapshots alone cannot see.</li><li><b>Find the true speed:</b> Comparing the expected spin against the snapshot reveals the exact leftover speed.</li><li><b>Smooth stretched join:</b> Advancing the hand at that true speed across wider gaps stops harsh jumps.</li></ul>",
      "dur": 70,
      "sound": false
     }
    ]
   }
  ]
 },
 {
  "area": "Hearing and compression",
  "topics": [
   {
    "id": "hearing",
    "name": "Hearing and audio codecs",
    "blurb": "How human ears really hear, and how MP3 shrinks music using those limits.",
    "items": [
     {
      "id": "EqualLoudnessContours",
      "title": "Equal loudness contours",
      "desc": "Our ears hear middle pitches easily, while low bass needs much more volume.",
      "notes": "<ul>\n<li><b>Quiet line:</b> The white curve shows the quietest sound you can hear at each pitch.</li>\n<li><b>Moving dots:</b> The orange dot shows how much louder bass must be to match a mid tone.</li>\n<li><b>Matching curves:</b> Each curve links sounds that feel equally loud, flattening out as volume rises.</li>\n<li><b>Why it matters:</b> Music sounds thin when played quietly because our ears lose bass first.</li>\n</ul>",
      "dur": 31,
      "sound": false
     },
     {
      "id": "BasilarMembrane",
      "title": "The basilar membrane: frequency to place",
      "desc": "Inside your ear, each pitch makes a different spot along one strip vibrate most.",
      "notes": "<ul>\n<li><b>Inner strip:</b> The yellow wave travels down the ear's tapered strip and peaks at one spot.</li>\n<li><b>Pitch map:</b> High pitches peak near the stiff start; low pitches peak near the wide end.</li>\n<li><b>Close tones:</b> Two similar pitches hit almost the same spot, so a loud one hides a quiet one.</li>\n<li><b>Far tones:</b> Move the pitches apart and they hit different spots, so you hear both clearly.</li>\n</ul>",
      "dur": 43,
      "sound": false
     },
     {
      "id": "SimultaneousMasking",
      "title": "Simultaneous masking",
      "desc": "A loud sound hides quieter sounds playing at nearby pitches at the same time.",
      "notes": "<ul>\n<li><b>Hidden zone:</b> Adding a loud tone creates a shaded zone where quieter nearby sounds vanish.</li>\n<li><b>Red dot:</b> Move the quiet tone near the loud one and it turns red because you cannot hear it.</li>\n<li><b>Upward reach:</b> Turning the loud tone up hides even more higher pitches above it.</li>\n<li><b>Listen:</b> You hear the quiet beeps alone, lose them beside the loud tone, then hear them higher up.</li>\n</ul>",
      "dur": 48,
      "sound": true
     },
     {
      "id": "TemporalMasking",
      "title": "Temporal masking",
      "desc": "A loud sound hides quiet clicks just after it and briefly right before it.",
      "notes": "<ul>\n<li><b>Loud block:</b> The yellow block is a loud sound, and the blue curve is the hidden zone around it.</li>\n<li><b>Hidden after:</b> Move the quiet click close after the loud sound and your ear cannot hear it yet.</li>\n<li><b>Hidden before:</b> Even a click right before the loud sound gets covered as the brain reacts faster.</li>\n<li><b>Why it matters:</b> Audio shrinkers can hide tiny flaws right next to loud beats.</li>\n</ul>",
      "dur": 30,
      "sound": false
     },
     {
      "id": "NoiseUnderMasking",
      "title": "Hiding quantisation noise",
      "desc": "Audio shrinkers save space by hiding rounding noise under sounds your ear already hears.",
      "notes": "<ul>\n<li><b>Music and limit:</b> Yellow bars are the music tones; the blue curve is what they hide.</li>\n<li><b>Adding noise:</b> Red bars rise as the encoder rounds numbers coarsely to save data.</li>\n<li><b>Staying hidden:</b> Loud areas hide lots of red noise, while quiet areas allow almost none.</li>\n<li><b>Why it matters:</b> Keeping all red noise under the blue line shrinks files without sounding bad.</li>\n</ul>",
      "dur": 20,
      "sound": false
     },
     {
      "id": "MDCTOverlapAdd",
      "title": "MDCT: overlapping frames",
      "desc": "Overlapping audio chunks cancel each other's glitches when added back together seamlessly.",
      "notes": "<ul>\n<li><b>Overlapping chunks:</b> Codecs slice audio into chunks that fade in and out, overlapping by half.</li>\n<li><b>Messy alone:</b> On its own, each decoded chunk comes back warped compared to the grey original.</li>\n<li><b>Clean sum:</b> Add neighboring overlapping chunks together and the warps cancel out completely.</li>\n<li><b>Why it matters:</b> Chunks stitch back together smoothly with zero clicks between them.</li>\n</ul>",
      "dur": 21,
      "sound": false
     },
     {
      "id": "PreEcho",
      "title": "Pre-echo and window switching",
      "desc": "Long chunks smear noise before a sudden drum hit; short chunks keep it tight.",
      "notes": "<ul>\n<li><b>Sudden hit:</b> A sharp drum hit starts out of silence, making any early noise easy to hear.</li>\n<li><b>Long chunks:</b> Coding with long chunks spreads rounding noise before the hit, creating a ghostly hiss.</li>\n<li><b>Short chunks:</b> Switching to tiny chunks traps that noise right next to the hit, hiding it.</li>\n<li><b>Listen:</b> Hear the fuzzy hiss before each click with long chunks, then crisp hits with short ones.</li>\n</ul>",
      "dur": 22,
      "sound": true
     },
     {
      "id": "CBRvsVBR",
      "title": "Constant vs variable bit rate",
      "desc": "Constant rate spends equal data on every moment; variable rate gives busy moments more.",
      "notes": "<ul>\n<li><b>Busy vs simple:</b> Each grey bar is a slice of music, from simple quiet parts to dense ones.</li>\n<li><b>Constant rate:</b> Every slice gets the same data, wasting space on simple parts and starving busy ones.</li>\n<li><b>Variable rate:</b> Busy slices get extra data and simple ones get less, keeping sound quality steady.</li>\n<li><b>When to use:</b> Constant rate suits live streams; variable rate makes better saved music files.</li>\n</ul>",
      "dur": 23,
      "sound": false
     }
    ]
   },
   {
    "id": "lossless",
    "name": "Data and lossless compression",
    "blurb": "How big audio files get, and how to shrink them without losing a bit.",
    "items": [
     {
      "id": "DataRateCalculation",
      "title": "How much data is digital audio?",
      "desc": "Audio file size grows with how many snapshots, how detailed, and how many channels.",
      "notes": "<ul>\n<li><b>Building the size:</b> Multiply channels, detail per snapshot, and snapshots per second to get data speed.</li>\n<li><b>CD example:</b> Stereo CD audio needs about 1.4 million bits per second, or 42 MB for four minutes.</li>\n<li><b>Scaling up:</b> Higher quality or dozens of studio tracks quickly grow to many gigabytes per hour.</li>\n<li><b>Drive sizes:</b> A 1 TB drive shows 931 GB because makers count in tens while computers count in twos.</li>\n</ul>",
      "dur": 49,
      "sound": false
     },
     {
      "id": "RunLengthEncoding",
      "title": "Run length encoding (RLE)",
      "desc": "Shrink repeated letters by storing a count, while leaving non-repeating letters alone.",
      "notes": "<ul>\n<li><b>Counting repeats:</b> Replace a stretch of identical letters with how many there are and the letter.</li>\n<li><b>The catch:</b> When nothing repeats, adding a \"1\" before every letter actually doubles the size.</li>\n<li><b>The fix:</b> Use a special star marker only for long repeats, leaving short parts untouched.</li>\n<li><b>Perfect rebuild:</b> Nothing is lost—the decoder expands every count back to the exact original.</li>\n</ul>",
      "dur": 42,
      "sound": false
     },
     {
      "id": "HuffmanTreeBuild",
      "title": "Building a Huffman tree",
      "desc": "Give common letters tiny codes and rare letters longer ones by building a tree.",
      "notes": "<ul>\n<li><b>Count and sort:</b> Count how often each letter appears, then line them up from rarest to most common.</li>\n<li><b>Join the smallest:</b> Pair the two rarest items, add their counts, and repeat until one tree remains.</li>\n<li><b>Read the codes:</b> Follow the branches to get short codes for common letters and long ones for rare ones.</li>\n<li><b>Why it matters:</b> Using fewer bits for frequent letters shrinks the total message without losing anything.</li>\n</ul>",
      "dur": 66,
      "sound": false
     },
     {
      "id": "HuffmanDecoding",
      "title": "Huffman decoding",
      "desc": "Turn compressed bits back into letters by following left and right turns down the tree.",
      "notes": "<ul>\n<li><b>Walk the tree:</b> Start at the top and follow each 0 or 1 down the matching branch.</li>\n<li><b>Hit a leaf:</b> Whenever you reach an end, write down that letter and jump back to the top.</li>\n<li><b>No spaces needed:</b> No letter's code starts another letter's code, so the bits split cleanly on their own.</li>\n</ul>",
      "dur": 22,
      "sound": false
     },
     {
      "id": "FLACPrediction",
      "title": "Lossless audio: code the prediction error",
      "desc": "Guess the next audio value from past ones and store only the tiny leftover error.",
      "notes": "<ul>\n<li><b>Guessing ahead:</b> Because audio moves smoothly, guessing the next number leaves only a tiny error.</li>\n<li><b>Better guesses:</b> Following the recent slope makes those leftover errors even closer to zero.</li>\n<li><b>Smaller storage:</b> Tiny numbers clustered near zero need far fewer bits than raw audio values.</li>\n<li><b>Exact rebuild:</b> The player makes the same guess and adds the error, restoring the exact original sound.</li>\n</ul>",
      "dur": 42,
      "sound": false
     }
    ]
   }
  ]
 },
 {
  "area": "Images and video",
  "topics": [
   {
    "id": "images",
    "name": "Digital images",
    "blurb": "How computers turn pictures into numbers, colours, and simple edits.",
    "items": [
     {
      "id": "PixelsAndBitDepth",
      "title": "Pixels and bit depth",
      "desc": "A photo is a grid of numbers; more bits mean more smooth shades.",
      "notes": "<ul>\n<li><b>Grid of dots:</b> Zoom in and each tiny square is one pixel with one number.</li>\n<li><b>Few bits:</b> Fewer shades turn smooth grey fades into chunky, visible bands.</li>\n<li><b>Standard 8-bit:</b> Most photos use 256 shades from pure black to pure white.</li>\n</ul>",
      "dur": 32,
      "sound": false
     },
     {
      "id": "GammaEncoding",
      "title": "How gamma spends the codes",
      "desc": "Gamma packs more saved numbers into dark shades so brightness steps look even.",
      "notes": "<ul>\n<li><b>Human eyes:</b> Evenly spaced light levels look like huge jumps in the dark.</li>\n<li><b>Smart encoding:</b> Gamma gives extra numbers to dark shades so every step looks smooth.</li>\n<li><b>Screen decoding:</b> Your display bends the curve back so output light matches the original.</li>\n<li><b>Wrong match:</b> A mismatched display curve makes the same photo look washed out or dark.</li>\n</ul>",
      "dur": 29,
      "sound": false
     },
     {
      "id": "RGBCubeToHue",
      "title": "From the RGB cube to hue",
      "desc": "Every colour lives in a 3D cube; viewing it corner-on reveals the colour wheel.",
      "notes": "<ul>\n<li><b>Colour cube:</b> Every colour is a point made of red, green, and blue amounts.</li>\n<li><b>Grey line:</b> The diagonal from black to white holds every shade of pure grey.</li>\n<li><b>Colour wheel:</b> Look down that grey line and the six pure colours form a hexagon.</li>\n<li><b>Three controls:</b> Angle sets colour, distance from centre sets vividness, and height sets brightness.</li>\n</ul>",
      "dur": 32,
      "sound": false
     },
     {
      "id": "YCbCrChannels",
      "title": "Luma and chrominance",
      "desc": "Split a colour photo into one brightness picture and two colour-difference pictures.",
      "notes": "<ul>\n<li><b>Brightness first:</b> Luma (overall brightness) weights green most because green looks brightest to us.</li>\n<li><b>Colour channels:</b> Two extra channels store how blue or red each spot is compared to brightness.</li>\n<li><b>Less detail:</b> Colour channels look blurry and simple, so compressors can shrink them safely.</li>\n<li><b>Lossless split:</b> Combining all three channels brings back the exact original red, green, and blue.</li>\n</ul>",
      "dur": 36,
      "sound": false
     },
     {
      "id": "ImageHistogram",
      "title": "Building a histogram",
      "desc": "Count how many pixels share each brightness level to see a photo's tone balance.",
      "notes": "<ul>\n<li><b>Sorting pixels:</b> Each pixel drops into the matching brightness bin from dark to bright.</li>\n<li><b>Counting heights:</b> Taller bars mean more pixels in the picture share that exact shade.</li>\n<li><b>Reading the shape:</b> A mostly light-grey photo builds a tall peak over on the right.</li>\n<li><b>Colour photos:</b> Full-colour images simply track one separate brightness chart per colour channel.</li>\n</ul>",
      "dur": 28,
      "sound": false
     },
     {
      "id": "GainAndBias",
      "title": "Gain and bias on a photo",
      "desc": "Shift a line up or tilt it steeper to change photo brightness and contrast.",
      "notes": "<ul>\n<li><b>Bias shifts brightness:</b> Lifting the line brightens every pixel; lowering it darkens the whole photo.</li>\n<li><b>Gain sets contrast:</b> A steeper line stretches tones apart; a flatter line makes everything greyer.</li>\n<li><b>Clipping in red:</b> Values pushed past pure black or white get cut off and lose detail.</li>\n<li><b>Neutral line:</b> A straight diagonal line leaves the original photo completely unchanged.</li>\n</ul>",
      "dur": 32,
      "sound": false
     },
     {
      "id": "Thresholding",
      "title": "Thresholding and masks",
      "desc": "Pick a brightness cutoff to turn a photo into a black-and-white cutout mask.",
      "notes": "<ul>\n<li><b>Simple cutoff:</b> Pixels brighter than the slider turn white; darker pixels turn solid black.</li>\n<li><b>Picking the spot:</b> Setting the cutoff between chart peaks cleanly separates the duck from the background.</li>\n<li><b>Swapping scenes:</b> Use the cutout mask to paste pixels from two different photos together.</li>\n</ul>",
      "dur": 36,
      "sound": false
     },
     {
      "id": "DilationErosion",
      "title": "Dilation and erosion",
      "desc": "Slide a small stamp over a cutout mask to fatten or shrink its shapes.",
      "notes": "<ul>\n<li><b>Sliding stamp:</b> A tiny 3-by-3 shape steps across every white pixel in the mask.</li>\n<li><b>Dilation grows:</b> Any black pixel touched by the stamp turns white, filling small gaps.</li>\n<li><b>Erosion shrinks:</b> A white pixel survives only if the whole stamp fits inside white.</li>\n<li><b>Why it matters:</b> Growing seals cracks while shrinking trims away stray dots and thin spikes.</li>\n</ul>",
      "dur": 48,
      "sound": false
     },
     {
      "id": "OpeningClosing",
      "title": "Tidying a mask: closing and opening",
      "desc": "Pair growing and shrinking in two orders to patch holes or erase stray specks.",
      "notes": "<ul>\n<li><b>Closing patches holes:</b> Grow first, then shrink back to fill gaps without fattening the shape.</li>\n<li><b>Opening erases specks:</b> Shrink first, then grow back to remove noise while keeping main shapes.</li>\n<li><b>Clean cutouts:</b> Both tricks tidy up messy masks made by simple brightness cutoffs.</li>\n</ul>",
      "dur": 36,
      "sound": false
     }
    ]
   },
   {
    "id": "imagefilters",
    "name": "Image filtering",
    "blurb": "How sliding a tiny grid over photos creates blurs and finds edges.",
    "items": [
     {
      "id": "Convolution2D",
      "title": "2D convolution, step by step",
      "desc": "Flip a small weight grid and slide it across a picture to filter pixels.",
      "notes": "<ul>\n<li><b>Flip first:</b> Rotate the small filter grid upside down before sliding it over the image.</li>\n<li><b>Multiply and add:</b> At every spot, multiply overlapping numbers and add them into one output pixel.</li>\n<li><b>Bigger output:</b> Including every partial overlap makes the full filtered grid larger than the input.</li>\n</ul>",
      "dur": 54,
      "sound": false
     },
     {
      "id": "EdgeHandling",
      "title": "Four ways to pad an image",
      "desc": "Pick how to invent missing pixels when a filter reaches past a photo's border.",
      "notes": "<ul>\n<li><b>Border problem:</b> A filter sitting on an edge pixel needs values that do not exist.</li>\n<li><b>Four choices:</b> Fill outside with black, repeat the edge, mirror the image, or wrap around.</li>\n<li><b>Avoid dark rims:</b> Filling with black darkens blurred borders, while the other three keep edges natural.</li>\n</ul>",
      "dur": 26,
      "sound": false
     },
     {
      "id": "BoxBlur",
      "title": "Blurring with bigger kernels",
      "desc": "Replace every pixel with the average of its neighbours to blur the photo.",
      "notes": "<ul>\n<li><b>Local average:</b> Each output pixel becomes the plain average of a square around it.</li>\n<li><b>Bigger box:</b> Averaging over a wider square mixes more pixels together for stronger blur.</li>\n<li><b>Dark frame:</b> Padding the outside with black pulls darkness inward, creating a shadowed border.</li>\n</ul>",
      "dur": 32,
      "sound": false
     },
     {
      "id": "SobelEdges",
      "title": "Finding edges with Sobel",
      "desc": "Compare neighbouring pixels left-to-right and top-to-bottom to spotlight sharp edges.",
      "notes": "<ul>\n<li><b>Two directions:</b> One filter spots vertical edges left-to-right; the other spots horizontal edges top-to-bottom.</li>\n<li><b>Grey means flat:</b> Smooth areas show up grey, while sharp brightness jumps light up bright or dark.</li>\n<li><b>Combine both:</b> Merging horizontal and vertical changes highlights every strong edge in any direction.</li>\n<li><b>Clean outline:</b> Applying a simple cutoff turns those strong edges into a crisp black-and-white sketch.</li>\n</ul>",
      "dur": 30,
      "sound": false
     }
    ]
   },
   {
    "id": "dct",
    "name": "The DCT and JPEG",
    "blurb": "How JPEG turns image blocks into wave patterns to shrink file sizes.",
    "items": [
     {
      "id": "EvenExtensionDCT",
      "title": "Where the DCT comes from",
      "desc": "Mirror a short list of numbers so its wave breakdown stays simple and real.",
      "notes": "<ul>\n<li><b>Mirror the list:</b> Reverse the numbers, tack them on, and tuck zeros between every entry.</li>\n<li><b>Symmetric shape:</b> Repeating this mirrored strip creates a balanced pattern with no messy imaginary waves.</li>\n<li><b>Trim the copy:</b> Because the wave readout mirrors itself, only the first three numbers matter.</li>\n<li><b>That is DCT:</b> Taking that first half and halving it gives the cosine wave breakdown.</li>\n</ul>",
      "dur": 34,
      "sound": false
     },
     {
      "id": "DCTBasisSynthesis",
      "title": "Adding up DCT basis functions",
      "desc": "Rebuild any short signal by stacking smooth wave patterns of different strengths.",
      "notes": "<ul>\n<li><b>Wave building blocks:</b> Each preset cosine wave gets scaled up or down by its own weight.</li>\n<li><b>Slow to fast:</b> Early waves capture gentle drifts, while later waves add quick, sharp wiggles.</li>\n<li><b>Watch it match:</b> Adding each weighted wave pulls the running sum closer to the target curve.</li>\n</ul>",
      "dur": 33,
      "sound": false
     },
     {
      "id": "EnergyCompaction",
      "title": "Why the DCT needs fewer coefficients",
      "desc": "Mirroring a ramp avoids sharp jumps, so cosine waves rebuild it with fewer numbers.",
      "notes": "<ul>\n<li><b>Harsh jump:</b> Repeating a ramp end-to-end creates a sudden cliff that needs many fast waves.</li>\n<li><b>Smooth mirror:</b> Mirroring the ramp makes a gentle triangle with no sudden cliff at all.</li>\n<li><b>Faster match:</b> Using just a few waves, the mirrored version nails the ramp without ripples.</li>\n<li><b>Smaller files:</b> Packing detail into fewer numbers lets compressors throw away the rest cleanly.</li>\n</ul>",
      "dur": 24,
      "sound": false
     },
     {
      "id": "DCTQuantisation",
      "title": "Quantising DCT coefficients",
      "desc": "Round fine-detail wave numbers harder than broad ones to shrink data with little blur.",
      "notes": "<ul>\n<li><b>Uneven rounding:</b> Divide wave weights and round them, using bigger steps for tiny fine details.</li>\n<li><b>Lots of zeros:</b> Most fast-wave weights round straight to zero, which packs down super small.</li>\n<li><b>Permanent trade-off:</b> Rebuilding gives a close copy, since rounding is where image data gets lost.</li>\n</ul>",
      "dur": 27,
      "sound": false
     },
     {
      "id": "DCT2DBasis",
      "title": "The 2D DCT basis",
      "desc": "Any small image square is a weighted mix of 64 checker-like wave tiles.",
      "notes": "<ul>\n<li><b>Tile patterns:</b> Multiplying one horizontal wave by one vertical wave makes each tiny pattern tile.</li>\n<li><b>Smooth to busy:</b> Gentle broad patterns sit top-left; busy fine-detail tiles sit bottom-right.</li>\n<li><b>Building the block:</b> Stacking weighted tiles one by one gradually paints back the whole image square.</li>\n</ul>",
      "dur": 35,
      "sound": false
     },
     {
      "id": "ChromaSubsampling",
      "title": "Sharing colour between pixels",
      "desc": "Keep full brightness detail while sharing colour across neighbour pixels to save space.",
      "notes": "<ul>\n<li><b>Sharp brightness:</b> Every pixel keeps its own brightness because human eyes spot brightness blur fast.</li>\n<li><b>Shared colour:</b> Neighbouring pixels share colour values, cutting a 4-by-2 block's data in half.</li>\n<li><b>Hard to notice:</b> Even shrinking colour to an eighth of the size still looks surprisingly crisp.</li>\n</ul>",
      "dur": 35,
      "sound": false
     },
     {
      "id": "JPEGBlockPipeline",
      "title": "Encoding and decoding a JPEG block",
      "desc": "Follow one 8-by-8 duck square through every step of JPEG shrinking and rebuilding.",
      "notes": "<ul>\n<li><b>Turn into waves:</b> Shift the square and convert it so most strength sits in the top-left.</li>\n<li><b>Round away detail:</b> Divide and round each number, turning most of the 64 spots into zeros.</li>\n<li><b>Zig-zag pack:</b> Read diagonally from smooth to busy, then replace all trailing zeros with one stop mark.</li>\n<li><b>Rebuild with trade-offs:</b> Reversing the steps recovers the duck, leaving faint ripples near sharp edges.</li>\n</ul>",
      "dur": 43,
      "sound": false
     }
    ]
   },
   {
    "id": "video",
    "name": "Video compression",
    "blurb": "How video shrinks huge files by reusing what barely moves between frames.",
    "items": [
     {
      "id": "FrameDifference",
      "title": "Frame differences and camera motion",
      "desc": "Save only what changed between frames, or shift the frame first when cameras pan.",
      "notes": "<ul>\n<li><b>Mostly identical:</b> Neighbouring video frames usually share almost the exact same background scene.</li>\n<li><b>Save the change:</b> Subtracting frames leaves mostly flat grey, keeping only the moving birds.</li>\n<li><b>Camera pans:</b> When the whole camera sweeps, every pixel shifts and the difference looks huge.</li>\n<li><b>Shift first:</b> Sliding the previous frame to match the pan makes the difference tiny again.</li>\n</ul>",
      "dur": 29,
      "sound": false
     },
     {
      "id": "MotionVectorSearch",
      "title": "Macroblock motion estimation",
      "desc": "Find where each square moved from the last frame and store just its arrow.",
      "notes": "<ul>\n<li><b>Split into squares:</b> Break the new video frame into small 16-by-16 blocks and pick one.</li>\n<li><b>Hunt for a match:</b> Slide that square around the previous frame to find the closest look-alike.</li>\n<li><b>Store the arrow:</b> Save a motion arrow to that spot plus any tiny leftover pixel differences.</li>\n</ul>",
      "dur": 30,
      "sound": false
     },
     {
      "id": "GOPReordering",
      "title": "Display and encoding order",
      "desc": "Send reference frames before frames that borrow from both the past and the future.",
      "notes": "<ul>\n<li><b>Three frame types:</b> Standalone frames need nothing; forward frames use earlier ones; two-way frames use both sides.</li>\n<li><b>Future problem:</b> In playback order, two-way frames need a future frame that has not arrived yet.</li>\n<li><b>Smart reordering:</b> The encoder sends needed reference frames early so the player can decode smoothly.</li>\n</ul>",
      "dur": 22,
      "sound": false
     },
     {
      "id": "StatisticalMultiplexing",
      "title": "Sharing the channel",
      "desc": "Let multiple video streams share one pipe instead of locking each to its peak.",
      "notes": "<ul>\n<li><b>Fixed lanes waste space:</b> Reserving each video's highest burst leaves most of the channel empty.</li>\n<li><b>Shared pipe wins:</b> Videos rarely spike at once, so busy streams borrow slack from quiet ones.</li>\n<li><b>More streams fit:</b> Pooling the bandwidth packs more video smoothly into the exact same channel.</li>\n</ul>",
      "dur": 15,
      "sound": false
     }
    ]
   }
  ]
 },
 {
  "area": "Beyond signals",
  "topics": [
   {
    "id": "ml",
    "name": "Machine learning",
    "blurb": "Two simple ways computers learn patterns: fitting lines and grouping data.",
    "items": [
     {
      "id": "GradientDescentLine",
      "title": "Fitting the line step by step",
      "desc": "Nudge a line downhill step by step until it fits the house prices best.",
      "notes": "<ul>\n<li><b>Measuring error:</b> Start with a flat guess; the red vertical lines show how far off each house is.</li>\n<li><b>Error map:</b> The contour map scores every possible line, with the best-fitting line at the valley bottom.</li>\n<li><b>Stepping downhill:</b> Each step moves opposite the uphill arrow—big steps on steep slopes, tiny ones near the bottom.</li>\n<li><b>Too big a step:</b> Set the step size too high and the line overshoots the valley, making errors worse.</li>\n</ul>",
      "dur": 68,
      "sound": false
     },
     {
      "id": "KMeansClustering",
      "title": "k-means on the iris petals",
      "desc": "Sort unlabeled flowers into three groups by repeating nearest-center assignment and averaging.",
      "notes": "<ul>\n<li><b>Start rough:</b> Drop three center markers onto the unlabeled petal dots, even in bad starting spots.</li>\n<li><b>Assign and move:</b> Link every flower to its closest center, then slide each center to its group's average.</li>\n<li><b>Repeat until still:</b> Keep repeating until zero flowers switch groups—here it settles in seven rounds.</li>\n<li><b>Why it matters:</b> Checking the real species shows it grouped almost every flower right without any labels.</li>\n</ul>",
      "dur": 64,
      "sound": false
     }
    ]
   },
   {
    "id": "git",
    "name": "Version control",
    "blurb": "Track code changes, save snapshots, and sync your work with Git.",
    "items": [
     {
      "id": "GitWorkflow",
      "title": "Commits on the move",
      "desc": "Watch edited files get staged, saved as snapshots, pushed to GitHub, and pulled back.",
      "notes": "<ul>\n<li><b>Four zones:</b> Your files move from your folder, to a staging box, to local history, then to GitHub.</li>\n<li><b>Stage and save:</b> Add marks changed files ready in green; commit saves them as one dated snapshot.</li>\n<li><b>Share online:</b> Push uploads your new snapshots to GitHub so you have a backup anywhere.</li>\n<li><b>Stay in sync:</b> Pull grabs updates from other computers first so your work stays up to date.</li>\n</ul>",
      "dur": 100,
      "sound": false
     }
    ]
   }
  ]
 }
];
