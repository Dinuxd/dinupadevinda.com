# Worker Retrieval Evaluation

Generated: 2026-12-26T02:34:11.672Z
Score: 20/20

This offline check evaluates the lexical half of the live hybrid retriever. Vectorize and Gemini are tested after deployment.

| Test | Pass | Expected hit | Top retrieved chunks |
| --- | --- | --- | --- |
| ml-projects | yes | vehicular-black-box, road-sign-detection, vehicle-horn-detection | project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-vehicle-horn-detection-with-audio-cnn-vjs8u6, project-aggressive-driving-detection-from-imu-sign-f8fkx1, project-lane-change-detection-from-imu-data-9eg0wt |
| computer-vision | yes | road-sign-detection, smart-fish-habitat, vehicular-black-box | project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-smart-fish-habitat-management-system-5telb1, project-road-sign-detection-with-yolo-and-onnx-1wj6cy, experience-trainee-software-engineer-ai-ml-at-scicom--zqw6up |
| chatbot-architecture | yes | portfolio-assistant | project-ai-portfolio-assistant-with-rag-and-vector-y4ei1, portfolio-assistant, experience-trainee-software-engineer-ai-ml-at-scicom--zqw6up, experience-research-and-development-inplant-trainee-a-10kubs |
| unsupported-google | yes | experience | profile, experience-trainee-software-engineer-ai-ml-at-scicom--zqw6up, experience-research-and-development-inplant-trainee-a-10kubs, experience-research-and-development-engineering-inter-lbyk6a |
| education | yes | education, bsc-eng-hons-electrical-and-electronics-engineering | education-bsc-physical-sciences-4hvbet, education-bsc-eng-hons-electrical-and-electronic-eng-1nd91o, education-gce-advanced-level-physical-stream-109z13, education-cima-chartered-global-management-accountan-18fbf7 |
| contact | yes | profile | profile, project-vehicular-black-box-vehicle-violation-dete-1nqyoo |
| audio-ml | yes | vehicle-horn-detection, crash-detection | project-vehicle-horn-detection-with-audio-cnn-vjs8u6, project-crash-detection-with-audio-and-imu-sensor--1nm1tq, project-ai-portfolio-assistant-with-rag-and-vector-y4ei1, experience-trainee-software-engineer-ai-ml-at-scicom--zqw6up |
| imu-work | yes | lane-change-detection, aggressive-driving, crash-detection | project-lane-change-detection-from-imu-data-9eg0wt, project-crash-detection-with-audio-and-imu-sensor--1nm1tq, project-aggressive-driving-detection-from-imu-sign-f8fkx1, project-vehicular-black-box-vehicle-violation-dete-1nqyoo |
| edge-deployment | yes | road-sign-detection, vehicle-horn-detection | project-road-sign-detection-with-yolo-and-onnx-1wj6cy, project-vehicle-horn-detection-with-audio-cnn-vjs8u6, experience-trainee-software-engineer-ai-ml-at-scicom--zqw6up, experience-research-and-development-inplant-trainee-a-10kubs |
| slt-experience | yes | research-and-development-engineering-intern | experience-research-and-development-engineering-inter-lbyk6a, honor-2nd-place-sri-lanka-youth-rapid-championsh-1i8tw7, honor-3-star-level-performance-sri-lanka-inter-s-thvpt5, project-industrial-equipment-and-atm-room-monitori-16b7tw |
| variosystems-experience | yes | research-and-development-inplant-trainee | project-factory-automation-at-variosystems-automat-1cr00g, experience-research-and-development-inplant-trainee-a-10kubs, project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-ai-portfolio-assistant-with-rag-and-vector-y4ei1 |
| certifications | yes | ai-ml-engineer-stage-2 | certification-artificial-intelligence-foundations-machin-trqhtx, certification-machine-learning-with-python-foundations-634yqo, certification-machine-learning-with-python-professional--1b2aot, certification-hands-on-ai-introduction-to-retrieval-augm-1exqw7 |
| backend | yes | brms-boarding-room-management-api, servicelink-local-hiring-platform | project-brms-boarding-room-management-api-14s7sh, project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-servicelink-local-hiring-platform-1udqm4, project-ai-portfolio-assistant-with-rag-and-vector-y4ei1 |
| fyp-production-claim | yes | vehicular-black-box | project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-smart-fish-habitat-management-system-5telb1, project-music-streaming-system-in-java-and-public--c5csy6, education-bsc-eng-hons-electrical-and-electronic-eng-1nd91o |
| python-skills | yes | vehicle-horn-detection | project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-edupress-store-x98x6x, project-ai-portfolio-assistant-with-rag-and-vector-y4ei1, project-crash-detection-with-audio-and-imu-sensor--1nm1tq |
| rag-skill-map | yes | portfolio-assistant | project-ai-portfolio-assistant-with-rag-and-vector-y4ei1, portfolio-assistant, certification-artificial-intelligence-foundations-machin-trqhtx, strengths |
| fish-vision | yes | smart-fish-habitat | project-smart-fish-habitat-management-system-5telb1, project-music-player-app-1lo3g5, project-vehicular-black-box-vehicle-violation-dete-1nqyoo, project-ai-portfolio-assistant-with-rag-and-vector-y4ei1 |
| road-sign-stack | yes | road-sign-detection | project-road-sign-detection-with-yolo-and-onnx-1wj6cy, project-crash-detection-with-audio-and-imu-sensor--1nm1tq, project-vehicle-horn-detection-with-audio-cnn-vjs8u6, project-aggressive-driving-detection-from-imu-sign-f8fkx1 |
| business-background | yes | cima-certificate-in-business-accounting | education-cima-chartered-global-management-accountan-18fbf7, project-brms-boarding-room-management-api-14s7sh, project-smart-fish-habitat-management-system-5telb1, certification-certificate-in-business-accounting-13bsdg |
| unsupported-salary | yes | none | project-lane-change-detection-from-imu-data-9eg0wt, project-vehicular-black-box-vehicle-violation-dete-1nqyoo, profile |

A failed row indicates that chunk wording, query expansion, or ranking should be reviewed.
