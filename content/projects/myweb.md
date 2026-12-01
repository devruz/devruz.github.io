---
title: "myweb: Spring Boot practice app"
date: 2026-11-24
note: "Java · Spring Boot"
---

A Spring Boot app I'm building while learning Java. It has the same sections as this website, each built with the pattern **Entity → Repository → Service → Controller → Template**.

**Built so far**

- A REST API for my gym workouts: `GET /api/workouts` and `GET /api/workouts/muscle/{muscle}`
- A `MuscleGroup` enum and an in-memory `WorkoutService`

**Tech:** Java 21, Spring Boot, Maven, Thymeleaf

[View the code on GitHub](https://github.com/devruz/myweb)
