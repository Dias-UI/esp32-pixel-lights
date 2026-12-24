#include "credentials.h"
#include <Arduino.h>
#include <WiFi.h>
#include <WebServer.h>
#include <Adafruit_NeoPixel.h>
#include "page.h"
WebServer server(80);
Adafruit_NeoPixel leds(300,4,NEO_GRB+NEO_KHZ800);
uint32_t last;bool live=false;
void setup(){Serial.begin(115200);leds.begin();leds.clear();leds.show();WiFi.softAP("Christmas-C3",LIGHTS_PASSWORD);
server.on("/",[]{server.send_P(200,"text/html; charset=utf-8",page);});
server.on("/frame",HTTP_POST,[]{String s=server.arg("plain");if(s.length()!=1800){server.send(400);return;}for(int i=0;i<300;i++){
unsigned long c=strtoul(s.substring(i*6,i*6+6).c_str(),nullptr,16);
leds.setPixelColor(i,((c>>16)&255)*12/255,((c>>8)&255)*12/255,(c&255)*12/255);}
leds.show();last=millis();live=true;server.send(200,"text/plain","ok");});server.begin();}
void loop(){static uint32_t report=0;if(millis()-report>1500){report=millis();Serial.printf("Lights AP=%s IP=%s clients=%d frames=%d\n",WiFi.softAPSSID().c_str(),WiFi.softAPIP().toString().c_str(),WiFi.softAPgetStationNum(),live);}server.handleClient();if(live&&millis()-last>2000){leds.clear();leds.show();live=false;}delay(1);}