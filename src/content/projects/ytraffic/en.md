---
title: "YTraffic"
summary: "Forecasting how busy the Toulouse metro will be from the time, the weather and events."
role: "Team project. I built the interface, the model is my teammates’ work."
---

## The project

YTraffic tries to predict when the Toulouse metro will be full, from the hour, the weather and events in town. It is a YBOOST project, done as a team.

## My part: the interface

I built the interface. You pick a line, then a station, and a curve shows the expected crowding through the day. You can lay temperature, humidity and rain over it, to see whether they move together.

I started with fake data while the model did not exist. When it was ready, I plugged in its real estimates instead. The model’s reliability score is shown next to the curve, as a reminder that it is only a forecast.

The site works wherever the API is hosted: the web server passes requests along.

## Time in the model

The model is my teammates’ work, but I kept one idea from it. To a computer, 11 pm and midnight are two numbers far apart. The hour has to be placed on a circle for them to be neighbours again.
