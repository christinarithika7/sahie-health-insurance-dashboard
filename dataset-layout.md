# SAHIE File Layout Overview: 2008 to 2023

**Product:** SAHIE File Layout Overview
**Filenames:** SAHIE Text and SAHIE CSV files 2008 to 2023
**Source:** Small Area Health Insurance Estimates Program, U.S. Census Bureau.

**Table 1: SAHIE File Layout: 2008 to 2023**

<table>
  <thead>
    <tr>
      <th>Variable</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>year</td>
      <td>Year of Estimate</td>
    </tr>
    <tr>
      <td>statefips</td>
      <td>Unique FIPS code for each state</td>
    </tr>
    <tr>
      <td>countyfips</td>
      <td>Unique FIPS code for each county within a state</td>
    </tr>
    <tr>
      <td>geocat</td>
      <td>Geography category:</td>
    </tr>
    <tr>
      <td></td>
      <td>40 - State geographic identifier</td>
    </tr>
    <tr>
      <td></td>
      <td>50 - County geographic identifier</td>
    </tr>
    <tr>
      <td>agecat</td>
      <td>Age category</td>
    </tr>
    <tr>
      <td></td>
      <td>0 - Under 65 years</td>
    </tr>
    <tr>
      <td></td>
      <td>1 - 18 to 64 years</td>
    </tr>
    <tr>
      <td></td>
      <td>2 - 40 to 64 years</td>
    </tr>
    <tr>
      <td></td>
      <td>3 - 50 to 64 years</td>
    </tr>
    <tr>
      <td></td>
      <td>4 - Under 19 years</td>
    </tr>
    <tr>
      <td></td>
      <td>5 - 21 to 64 years</td>
    </tr>
    <tr>
      <td>racecat</td>
      <td>Race category</td>
    </tr>
    <tr>
      <td></td>
      <td>0 - All races</td>
    </tr>
    <tr>
      <td></td>
      <td>Only state estimates have racecat=1,2,3,4,5,6,7 values</td>
    </tr>
    <tr>
      <td></td>
      <td>1 - White alone, not Hispanic or Latino</td>
    </tr>
    <tr>
      <td></td>
      <td>2 - Black or African American alone, not Hispanic or Latino</td>
    </tr>
    <tr>
      <td></td>
      <td>3 - Hispanic or Latino (any race)</td>
    </tr>
    <tr>
      <td></td>
      <td>4 - American Indian and Alaska Native alone, not Hispanic or Latino</td>
    </tr>
    <tr>
      <td></td>
      <td>5 - Asian alone, not Hispanic or Latino</td>
    </tr>
    <tr>
      <td></td>
      <td>6 - Native Hawaiian and Other Pacific Islander alone, not Hispanic or Latino</td>
    </tr>
    <tr>
      <td></td>
      <td>7 - Two or More Races, not Hispanic or Latino</td>
    </tr>
    <tr>
      <td>sexcat</td>
      <td>Sex category</td>
    </tr>
    <tr>
      <td></td>
      <td>0 - Both sexes</td>
    </tr>
    <tr>
      <td></td>
      <td>1 - Male</td>
    </tr>
    <tr>
      <td></td>
      <td>2 - Female</td>
    </tr>
    <tr>
      <td>iprcat</td>
      <td>Income category</td>
    </tr>
    <tr>
      <td></td>
      <td>0 - All income levels</td>
    </tr>
    <tr>
      <td></td>
      <td>1 - At or below 200% of poverty</td>
    </tr>
    <tr>
      <td></td>
      <td>2 - At or below 250% of poverty</td>
    </tr>
    <tr>
      <td></td>
      <td>3 - At or below 138% of poverty</td>
    </tr>
    <tr>
      <td></td>
      <td>4 - At or below 400% of poverty</td>
    </tr>
    <tr>
      <td></td>
      <td>5 - Between 138% - 400% of poverty</td>
    </tr>
    <tr>
      <td>NIPR</td>
      <td>Number in demographic group for <income category></td>
    </tr>
    <tr>
      <td>nipr_moe</td>
      <td>MOE for NIPR</td>
    </tr>
    <tr>
      <td>NUI</td>
      <td>Number uninsured</td>
    </tr>
    <tr>
      <td>nui_moe</td>
      <td>MOE for NUI</td>
    </tr>
    <tr>
      <td>NIC</td>
      <td>Number insured</td>
    </tr>
    <tr>
      <td>nic_moe</td>
      <td>MOE for NIC</td>
    </tr>
    <tr>
      <td>PCTUI</td>
      <td>Percent uninsured in demographic group for <income category></td>
    </tr>
    <tr>
      <td>pctui_moe</td>
      <td>MOE for PCTUI</td>
    </tr>
    <tr>
      <td>PCTIC</td>
      <td>Percent insured in demographic group for <income category></td>
    </tr>
    <tr>
      <td>pctic_moe</td>
      <td>MOE for PCTIC</td>
    </tr>
    <tr>
      <td>PCTELIG</td>
      <td>Percent uninsured in demographic group for all income levels</td>
    </tr>
    <tr>
      <td>pctelig_moe</td>
      <td>MOE for PCTELIG</td>
    </tr>
    <tr>
      <td>PCTLIIC</td>
      <td>Percent insured in demographic group for all income levels</td>
    </tr>
    <tr>
      <td>pcteliic_moe</td>
      <td>MOE for PCTLIIC</td>
    </tr>
    <tr>
      <td>state_name</td>
      <td>State name</td>
    </tr>
    <tr>
      <td>county_name</td>
      <td>County name</td>
    </tr>
  </tbody>
</table>

**Note 1:** A margin of error (MOE) is the difference between an estimate and its upper or lower confidence bounds. Confidence bounds can be created by adding the margin of error to the estimate (for an upper bound) and subtracting the margin of error from the estimate (for a lower bound). All published margins of error for the Small Area Health Insurance Estimates program are based on a 90 percent confidence level.

**Note 2:** The number in a demographic group is the number of people in the poverty universe in that age, sex, and race/Hispanic origin group.

**Note 3:** Values for Kalawao, HI (15-005) should be considered N/A or missing.

**Note 4:** MOEs of zero should be assumed to be <1 for counts and <0.1 for percentages.

**General Note:** Details may not sum to totals because of rounding

---

Table 2: SAHIE Historical Layout Information: 2008 to 2023

<table>
  <thead>
    <tr>
      <th>Variable</th>
      <th>Description</th>
      <th>SAHIE Years</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>agecat</td>
      <td>Age category</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>0 - Under 65 years</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>1 - 18 to 64 years</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>2 - 40 to 64 years</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>3 - 50 to 64 years</td>
      <td>2008 - 2023</td>
      <td>For SAHIE year's 2008 and 2009, age 50 to 64 was only available at the state level.</td>
    </tr>
    <tr>
      <td></td>
      <td>4 - Under 19 years</td>
      <td>2008 - 2023</td>
      <td>Not available by race or sex categories. Available by all income categories</td>
    </tr>
    <tr>
      <td></td>
      <td>5 - 21 to 64 years</td>
      <td>2014 - 2023</td>
      <td>Category is available for 2014 SAHIE and subsequent years</td>
    </tr>
    <tr>
      <td>racecat</td>
      <td>Race category</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>0 - All races</td>
      <td>2005 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>1 - White alone, not Hispanic or Latino</td>
      <td>2008 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td></td>
      <td>2 - Black or African American alone, not Hispanic or Latino</td>
      <td>2008 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td></td>
      <td>3 - Hispanic or Latino (any race)</td>
      <td>2008 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td></td>
      <td>4 - American Indian and Alaska Native alone, not Hispanic or Latino</td>
      <td>2021 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td></td>
      <td>5 - Asian alone, not Hispanic or Latino</td>
      <td>2021 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td></td>
      <td>6 - Native Hawaiian and Other Pacific Islander alone, not Hispanic or Latino</td>
      <td>2021 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td></td>
      <td>7 - Two or More Races, not Hispanic or Latino</td>
      <td>2021 - 2023</td>
      <td>Available only at the state level</td>
    </tr>
    <tr>
      <td>sexcat</td>
      <td>Sex category</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>0 - Both sexes</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>1 - Male</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>2 - Female</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td>iprcat</td>
      <td>Income category</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>0 - All income levels</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>1 - At or below 200% of poverty</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>2 - At or below 250% of poverty</td>
      <td>2008 - 2023</td>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <td>3 - At or below 138% of poverty</td>
      <td>2008 - 2023</td>
      <td>Category is available for 2008 SAHIE and subsequent years. Was not available for 2005-2007 SAHIE using the CPS.</td>
    </tr>
    <tr>
      <td></td>
      <td>4 - At or below 400% of poverty</td>
      <td>2008 - 2023</td>
      <td>Category is available for 2008 SAHIE and subsequent years. Was not available for 2005-2007 SAHIE using the CPS.</td>
    </tr>
    <tr>
      <td></td>
      <td>5 - Between 138% - 400% of poverty</td>
      <td>2012 - 2023</td>
      <td>Category is available for 2012 SAHIE and subsequent years</td>
    </tr>
  </tbody>
</table>

Note 1: Most demographic and income categories were carried over from the 2005-2007 Small Area Health Insurance Estimates (SAHIE) that used the Current Population Survey (CPS) data. Noted in the table are additional age and income categories that were added after SAHIE transitioned to using the American Community Survey (ACS).
