---
title: "L'Atelier de Camille"
summary: "Full-stack development internship at Loud."
lead: "Full-stack development internship at Loud: technical audit of the existing codebase, booking domain modeling and secured API, a security bug fix, and a finished sign-up flow for an online booking platform built for a nail technician."
role: "Internship at Loud, in a team. I built bookings on the server side and the sign-up page."
---

## The Project

This internship took place at Loud, the company of my internship supervisor, Ludovic Roux, based in Toulouse, France, founded in 2025 right after he finished his studies, in the custom software development industry. His main activity is development work for a proprietary trading firm, his primary client, but he also takes on more punctual projects for other organisations, such as a town hall for canteen management or this one, L'Atelier de Camille, alongside teaching work in higher education. In the custom-development market, where software agencies, standardized SaaS products and independents all coexist, Loud focuses on the specific needs of small businesses, independents and local authorities, mostly within a local client base.

L'Atelier de Camille is exactly that kind of engagement: an online booking platform for an independent nail technician, in the beauty and personal care sector, undergoing rapid digitalisation. Clients now expect to book from their phone, while the professional wants full control over her schedule, the approval of every request, and how her client base is tracked. The specification is explicit on this: no booking is possible until Camille has explicitly opened a time slot, and every request goes through manual approval before any deposit is charged.

The project benefited from team continuity across different internship periods with other interns, notably Loïc Delprat and Ylan Dessenne. To structure tasks and track progress, we used a Notion workspace featuring a Kanban board set up by Ludovic Roux, grouping all tickets and features to be developed. Real-time communication, screen sharing, and technical coordination among team members took place via Discord. My personal working environment relied on VS Code for development, combined with Postman to thoroughly test API routes, simulate HTTP requests, validate response codes, and handle JWT authentication tokens.

I joined a project already in motion: a fairly advanced Spring Boot backend (JWT authentication, user, service and availability-slot management already working), and a Next.js frontend still at the template stage. Before writing a single line of code, I spent the first part of the internship on a full audit: mapping the existing architecture (controller/service/repository layers, naming conventions, security setup), systematically comparing it against the functional specification, the target tech stack, and the target database schema already defined for the project, then precisely listing the gaps (Spring Boot version, missing entities like bookings or payments, dependencies not yet installed) and the open questions to settle before acting. Rather than a one-off audit, I made a habit of documenting each of my actions throughout the internship, ticket by ticket: this personal technical documentation became my guiding thread, letting me know exactly what I had done and where I stood, and it also helped me internalise how Spring Boot works by explaining it through the project's own code, to make sure I fully understood the ground before touching it.

Building on that, I owned the booking feature end to end on the backend, split across several successive tickets. I first modeled the Booking entity: beyond the strict acceptance criteria, I chose to include the booked time slot (consistent with the database schema) and to represent the status as an enum type rather than a plain string, for extra type safety. I verified this in a real run by starting the application and checking that the SQL schema Hibernate auto-generated matched the expected columns exactly.

I then built the booking management API: create, update and delete, restricted to the admin. Two design decisions shaped this work: price and deposit are copied from the service at creation time (a pricing snapshot, so a later price change by Camille never rewrites past bookings), and updates are partial, any field left out of the request stays unchanged, consistent with conventions already used elsewhere in the project. I tested every case (create, update, delete, plus error cases: no token, non-existent service, invalid request) and documented the results.

The next ticket added read routes, with a stricter authorization requirement than other resources: the admin must see every booking, while each client should only see her own. I reused an authorization pattern already present in the project (admin role or resource owner) to stay consistent with established conventions. While testing this with several test accounts, I found that denied access was returning a 500 instead of the expected 403, an issue that actually affected several endpoints across the project, not just bookings. I traced the cause to the application's central error handler, which wasn't handling this type of security exception, and fixed the behaviour by adding the missing handling there. The fix turned out to resolve the issue across every affected endpoint in the project.

In parallel, on the frontend, I finished the sign-up page, which already had an initial structure (layout, validation dependencies) in place. Several things were still needed to cover all the required criteria: separate first-name and last-name fields instead of a single full-name field, an actual call to the registration API with a redirect on success (the draft only logged to the console), client-side validation genuinely aligned with the backend's rules (password format, French phone format), and above all, handling the errors returned by the server: email or phone already in use, detailed field-level validation errors, generic network errors. I verified this contract end to end, backend running, using the exact payload sent by the form. Once those criteria were covered, I added several usability improvements with no extra dependency: a more compact layout, a show/hide password toggle, a visual country indicator on the phone field, and two mandatory GDPR consent checkboxes (terms and privacy policy), while clearly documenting the limit of that implementation: consent is currently handled on the frontend only, and full compliance would require persisting it on the backend too.

All of this work follows project conventions I respected: a dedicated Git branch per ticket, merged via pull request into a shared integration branch. That organisation got me used to working on code already written by others, understanding how it worked before changing it, and documenting my changes so they stayed understandable to the rest of the team.

## Tech Stack

- Java 21 / Spring Boot, layered architecture (controller → service interface/implementation → repository)
- Spring Data JPA / Hibernate for persistence, @ManyToOne relations and typed enums (@Enumerated)
- Spring Security with stateless JWT authentication, a dedicated auth filter, method-level authorization (@PreAuthorize) with SpEL expressions
- Centralised error handling via multiple coexisting @RestControllerAdvice handlers (unified response format)
- Declarative validation (Bean Validation) with regex rules kept consistent between frontend and backend
- DTOs split into request and response objects, isolating entities from the API contract
- Interactive API documentation with Swagger / SpringDoc OpenAPI
- In-memory H2 database for development with seeded test data, PostgreSQL planned for production
- Next.js (App Router), React and TypeScript, forms with react-hook-form and Zod validation
- Development & collaboration tools: VS Code, Postman, Notion (Kanban boards), Discord for team communication
- Team Git workflow: one branch per ticket, reviewed and merged via pull request into an integration branch

## Features

- Team collaboration and project continuity across internship periods (with Loïc Delprat and Ylan Dessenne) using Notion (Kanban) and Discord
- Full technical audit of the existing codebase, compared against the specification, the target stack and the project's target database schema, with a precise list of gaps and open questions
- Personal technical documentation kept throughout the internship, ticket by ticket, serving as a guiding thread for progress
- Booking domain model: typed status, price and deposit, linked to the client, the service and the time slot
- Secured booking management API (create, update, delete) tested via Postman and restricted to the admin
- Booking read routes with fine-grained admin-or-owner authorization
- Diagnosed and fixed a cross-cutting security bug (500s instead of 403s on denied access) in the central error handler
- Completed the sign-up form in VS Code: validation, server call, and error handling
- Usability improvements to the form: password toggle, phone prefix, GDPR consent

## Conclusion

This internship moved me from a learner's role on personal projects to a contributor's role on code already written by others, with its own conventions, historical choices and constraints. The main feeling was a shift: learning to read and respect other people's work before learning to write my own, a different kind of rigour than working alone from a blank slate.

The main difficulty was managing dependencies between my own unmerged tickets: building the booking model, then its management API, then its read routes, each following on a separate branch not yet integrated into the shared branch. That meant tracking each one's progress closely to avoid losing code or breaking consistency. This constraint revealed a real strength of mine: documenting and tracing my design decisions so they stay understandable outside my own head, but also room to grow in anticipating task dependencies before splitting work into tickets.

More than anything, this internship revealed how much I care about software engineering practices, and specifically about infrastructure and runtime environments. During the initial audit, what caught my attention most wasn't any particular feature, but issues like externalising secrets, separating development and production configuration, or the lack of containerisation (Docker, PostgreSQL) that the specification still called for. These questions of configuration, deployment and environment reliability interest me today more than adding new features, and are steering my career plans toward DevOps and system administration.
