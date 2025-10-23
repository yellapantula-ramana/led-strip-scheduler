#include <FastLED.h>

#define LED_PIN     6
#define NUM_LEDS    30
CRGB leds[NUM_LEDS];

void setup() {
  FastLED.addLeds<WS2812B, LED_PIN, GRB>(leds, NUM_LEDS);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    String command = Serial.readStringUntil('\n');
    command.trim();
    
    // Expect: "R,G,B" e.g., "255,0,0"
    int comma1 = command.indexOf(',');
    int comma2 = command.indexOf(',', comma1 + 1);
    
    if (comma1 != -1 && comma2 != -1) {
      int r = command.substring(0, comma1).toInt();
      int g = command.substring(comma1 + 1, comma2).toInt();
      int b = command.substring(comma2 + 1).toInt();
      
      fill_solid(leds, NUM_LEDS, CRGB(r, g, b));
      FastLED.show();
    }
  }
}