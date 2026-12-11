# Business Insights Report — Recruitment Analytics

**Project:** Recruitment Analytics – SQL & Power BI  
**Dataset:** 240 synthetic applications, January–December 2025  
**Prepared by:** Ayush Mahale  
**Report type:** Sample analytical report

> **Synthetic data notice.** All findings below come from a synthetic demonstration dataset. They do not describe AMVett customers, a real recruitment agency, real candidates or real business results. The report shows how a recruitment manager could read the dashboard. It does not claim a real performance improvement.

---

## 1. Executive summary

The synthetic dataset contains **240 applications**. **160 candidates (66.7%)** passed screening, **81 (33.8%)** were shortlisted, **42 (17.5%)** were interviewed and **21 (8.8%)** were hired.

The average time to hire was **38.8 days** across the 21 hires.

The main pattern is a large drop after screening. Screening removes about one third of applications. Shortlisting then removes about half of the remaining candidates. Interview and offer stages each convert about half of the candidates who reach them.

Source volume and source quality do not match. **Job Board** produced the most applications (67), but only 3 hires (4.5%). **Employee Referral** produced 27 applications and 5 hires (18.5%). **Company Website** produced 33 applications and 5 hires (15.2%).

These are sample findings. A manager should validate them with real source, cost and vacancy data before making a decision.

---

## 2. Headline KPIs

| KPI | Result |
|---|---:|
| Total applications | 240 |
| Screened candidates | 160 |
| Shortlisted candidates | 81 |
| Interviewed candidates | 42 |
| Hired candidates | 21 |
| Hiring conversion rate | 8.8% |
| Average time to hire | 38.8 days |
| Screening pass rate | 66.7% |
| Shortlist rate, screened candidates | 50.6% |
| Interview rate, shortlisted candidates | 51.9% |
| Hire rate, interviewed candidates | 50.0% |

---

## 3. Key observations

### 3.1 The funnel loses most candidates before interview

The largest volume drop is from application to screening. Of 240 applications, 67 failed screening and 13 were still pending. Only 160 entered the qualified pipeline.

A second large drop happens at shortlisting. Of the 160 screened candidates, 81 were shortlisted. The other 79 did not progress.

The interview stage also loses about half of the shortlisted group. **39 of 81 shortlisted candidates were not interviewed** in this extract.

### 3.2 Application volume is concentrated in two sources

Job Board (67) and LinkedIn (64) produced **131 of 240 applications**, or 54.6% of the total. Company Website, Campus Drive, Employee Referral and Recruitment Agency together produced 109 applications.

High volume does not mean high hiring output. Job Board produced 3 hires from 67 applications. LinkedIn produced 4 hires from 64.

### 3.3 Referral and owned channels show stronger conversion

| Source | Applications | Hires | Hire rate | Avg. days to hire |
|---|---:|---:|---:|---:|
| Employee Referral | 27 | 5 | 18.5% | 30.6 |
| Company Website | 33 | 5 | 15.2% | 34.2 |
| Campus Drive | 31 | 4 | 12.9% | 40.8 |
| LinkedIn | 64 | 4 | 6.3% | 44.5 |
| Job Board | 67 | 3 | 4.5% | 49.7 |
| Recruitment Agency | 18 | 0 | 0.0% | No hires |

Employee Referral has the best hire rate and the shortest average time to hire in this sample. Company Website is close behind. Both have smaller application volumes, so the rates are less stable than the two high-volume sources.

Recruitment Agency produced no hires from 18 applications. This is a signal to review the agency brief and candidate quality. It is not proof that the agency is ineffective, because the sample is small and the dataset has no cost or vacancy data.

### 3.4 Software Engineer has the highest demand but not the highest conversion

| Role | Applications | Hires | Hire rate | Avg. days to hire |
|---|---:|---:|---:|---:|
| Software Engineer | 73 | 5 | 6.8% | 43.6 |
| Data Analyst | 52 | 5 | 9.6% | 33.2 |
| Business Analyst | 42 | 5 | 11.9% | 36.0 |
| Sales Executive | 42 | 4 | 9.5% | 40.3 |
| HR Coordinator | 31 | 2 | 6.5% | 44.5 |

Software Engineer received the most applications, but its hire rate is below the Business Analyst and Data Analyst rates. It also has one of the longer average times to hire.

### 3.5 Time to hire varies by role and source

The overall average is 38.8 days. HR Coordinator (44.5 days) and Software Engineer (43.6 days) take the longest in this sample. Data Analyst is the fastest at 33.2 days.

By source, Job Board hires take the longest on average (49.7 days). Employee Referral hires are the fastest (30.6 days).

### 3.6 Monthly volume is uneven

Application volume ranges from 9 in December to 31 in October. September and October are the busiest months, with 27 and 31 applications. February, July, August and December are quieter.

Hiring does not follow application volume exactly. September had 7 hires, October had 4, and November had none. A manager should compare monthly demand with recruiter capacity and vacancy timing before treating this as seasonality.

---

## 4. Potential bottlenecks

### Bottleneck 1: Screening quality

Only 66.7% of applications passed screening. Campus Drive (45.2%) and Recruitment Agency (44.4%) have the lowest screening pass rates. Job Board is also below the overall rate at 59.7%, despite its high volume.

**Question to investigate:** Are the source audiences mismatched to the role requirements, or is the screening rule too strict?

### Bottleneck 2: Shortlist-to-interview handoff

39 shortlisted candidates were not interviewed. This is 48.1% of the shortlist. The cause is not in the dataset. Possible causes include interviewer availability, candidate withdrawal, scheduling delay or role priority changes. These are hypotheses, not findings.

**Question to investigate:** How many days pass between shortlist and first interview? The current dataset does not capture that timestamp.

### Bottleneck 3: Long time to hire for some roles

The overall average is 38.8 days, but HR Coordinator (44.5) and Software Engineer (43.6) are above it. Job Board hires average 49.7 days.

**Question to investigate:** Which stage causes the delay? The dataset has total days only, not stage-level timestamps.

### Bottleneck 4: Low yield from high-volume sources

Job Board and LinkedIn generate most applications but convert at 4.5% and 6.3%. The dataset does not include source cost, so a cost-per-hire comparison cannot be made.

**Question to investigate:** What is the cost and recruiter effort per hire for each source?

---

## 5. Recommendations

These recommendations are for discussion. They are based on synthetic data and must be tested against real records.

1. **Review the agency brief.** Zero hires from 18 agency applications is a warning sign. Check the role brief, the candidate profile and the agency's submission quality. Compare cost per hire before changing the contract.
2. **Protect the referral and company website flows.** They show the strongest hire rates in the sample. Keep referral communication clear and make the careers page application path easy to complete.
3. **Audit screening rules for Campus Drive and Recruitment Agency.** Their screening pass rates are below 50%. Check whether the criteria match the role and the candidate audience.
4. **Measure the shortlist-to-interview delay.** Add a shortlist date and an interview date. The current data shows the drop but not the cause.
5. **Set source targets by quality, not volume.** Use applications, shortlist rate, hire rate and average time to hire together. A high-volume source with a low hire rate can still be useful, but it needs a clear reason.
6. **Review capacity for Software Engineer and HR Coordinator roles.** These roles have the longest average time to hire. Check interviewer availability and the number of open vacancies.
7. **Compare like with like.** Use at least two or three months of real data before drawing a trend. The synthetic sample is too small for a firm seasonal conclusion.

---

## 6. How a recruitment manager could use the dashboard

- Start with the KPI cards to check total volume, conversion and time to hire.
- Use the funnel to find the largest drop. In this sample, the drop after screening and the shortlist-to-interview gap are the main points.
- Filter by source to compare quality, not only volume.
- Filter by role to see where demand and hiring output differ.
- Use the monthly trend to plan recruiter and interviewer capacity.
- Read the sample size before acting on a rate. A 0% rate from 18 applications is weaker evidence than a 6% rate from 67 applications.

---

## 7. Limitations

- The dataset is synthetic and deliberately shaped. It is not a random sample.
- The dataset has no source cost, salary, placement fee or recruiter time data. Return on investment cannot be calculated.
- The dataset has no stage timestamps beyond total time to hire.
- The dataset has no rejection reasons, withdrawal reasons or vacancy IDs.
- The dataset has no demographic data, so no fairness or adverse-impact conclusion is possible.
- The report does not claim causation. It describes patterns and proposes questions for a real review.

---

## 8. Suggested next analysis with real data

1. Add source cost and calculate cost per application, shortlist and hire.
2. Add vacancy ID and open date to measure time to fill.
3. Add stage timestamps to locate delay by stage.
4. Add rejection and withdrawal reasons.
5. Add hiring manager feedback and offer outcome.
6. Compare source performance by role, not only overall.
7. Review data quality with the recruitment team before publishing any KPI.
