# Open Golf Index Calculation

OGIN calculates an independent open golf index. It is not an official WHS, GHIN, USGA, or R&A handicap service.

The score differential formula is:

```text
((Adjusted Gross Score - Course Rating - PCC) * 113) / Slope Rating
```

The MVP target is to calculate an index from the best 8 score differentials in the most recent 20 rounds, rounded to one decimal place. The implementation also supports smaller histories during early player onboarding.
