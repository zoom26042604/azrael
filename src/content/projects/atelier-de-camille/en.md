---
title: "L’Atelier de Camille"
summary: "My internship: a booking platform for a nail technician."
role: "Internship at Loud, in a team. I built bookings on the server side and the sign-up page."
---

Customers want to book from their phone. Camille wants to stay in control: no booking without a slot she opened, and every request goes through her approval.

I joined a project others had already started. I first read the code and compared it with the specification, then took charge of bookings: the model, the administrator’s actions, and reading them, where each customer only sees her own.

The price is copied into the booking when it is created. If Camille changes her rates, past bookings do not move.

While testing with several accounts, I noticed that a refused access returned a server error instead of a clean refusal. The cause was in the central error handling, and fixing it there solved every affected case at once.
