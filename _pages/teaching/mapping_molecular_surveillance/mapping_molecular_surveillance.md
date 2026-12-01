---
permalink: /teaching/mapping_molecular_surveillance
title: Mapping molecular surveillance
categories:
  - howto
tags:
  - geo
  - R
toc: true
author_profile: false
---


*Prepared for IDDO data dojo 15/12/2026*

Lots of us need to make maps. Let’s go through the basics of making maps
with an example using Kelch 13 surveillance data in southern and eastern
Africa. Mutations in the Kelch 13 gene are associated with artemisinin
partial resistance. Surveillance of the Kelch 13 is conducted to give
early warning of emerging drug resistance.

## Packages

``` r
library(tidyverse)
library(sf)  # spatial features - important spatial package!
library(rnaturalearth) # for national borders
library(devtools)
theme_set(theme_bw()) # my personal preference
```

## Read in data

Grab data for today’s workshop from
[github](https://github.com/Stephanie-van-Wyk/MARC_SEA_dashboard/blob/main/tidied_k13_dashboard_data.csv)

This data is from the MARCSE-Africa data dashboard, which makes
available advance data of Kelch 13 surveillance in southern and eastern
Africa, and some other stuff.

``` r
k13_data <- read.csv("tidied_k13_dashboard_data.csv")
head(k13_data)
```

Have a look at the data - what are the columns you can see?

### Marker column

The `Marker` column tells us whether the row in the data.frame is
describing detection of a Kelch 13 mutation or Kelch 13 wildtype
(absence of any of the mutations we’re interested in in the gene). We’ll
need to separate out wildtypes, mutations associated with drug
resistance, and mutations associated with drug sensitivity, to make
sensible visualisations.

Grab the WHO Compendium of Markers of Malaria Resistance from my cheeky
R package (<https://github.com/lu-harr/looseMalaria>):

``` r
# devtools::install_github("lu-harr/looseMalaria")
library(looseMalaria)

looseMalaria::k13_reference
```

And join the WHO Compendium with our dataset:

``` r
unique(k13_data$Marker)

k13_data <- left_join(k13_data, looseMalaria::k13_reference,
                      by = join_by(Marker == marker))

# check our join
k13_data %>% 
  select(Marker, status) %>% 
  unique()
```

## First plot

Let’s make a plot of prevalences over times and countries first.

``` r
ggplot(data = k13_data) +
  geom_point(aes(x = year, y = Present / Tested)) +
  scale_x_continuous("Year", breaks = seq(2013, 2024, 2)) +
  ylab("Prevalence")
```

![](mapping_molecular_surveillance_files/figure-gfm/plot-1.png)<!-- -->

**Question**: Can you edit the plot to show records of drug
resistance-associated mutations only?

**Question**: Can you make the size of the points in the plot above vary
by size and decrease the point opacity so that we can see points that
are on top of each other?

## Now for a map

Let’s make a map! We’ll need to grab national borders first

``` r
se_afr <- ne_countries(continent = "Africa")

ggplot(data = k13_data %>% 
         filter(!is.na(status)) %>%
         arrange(Present/Tested)) +
  geom_sf(data = se_afr %>% 
            filter(name %in% k13_data$Country))
```

![](mapping_molecular_surveillance_files/figure-gfm/map-1.png)<!-- -->

Now let’s pop the data on there:

``` r
ggplot(data = k13_data %>% 
         filter(!is.na(status)) %>%
         arrange(Present/Tested)) +
  geom_sf(data = se_afr %>% 
            filter(name %in% k13_data$Country)) +
  geom_point(aes(x = Longitude, y = Latitude, 
                 col = Present/Tested, 
                 size = Tested), 
             alpha = 0.5) +
  scale_colour_viridis_c("Prevalence", trans = "sqrt") +
  scale_size_continuous(breaks = c(1, 10, 100, 1000))
```

![](mapping_molecular_surveillance_files/figure-gfm/map2-1.png)<!-- -->

Let’s talk through why I made some of the aesthetic choices above first:

1.  `arrange(Present/Tested)`
2.  `scale_colour_viridis_c`
3.  `trans = "sqrt"`
4.  `breaks = c(1, 10, 100, 1000)`

**Question**: Some of the countries in `k13_data` are missing - can you
fix this bug?

**Question**: Can you edit the map to show detections of wildtypes
(i.e., absence of mutants) underneath the detected mutations?

**Question**: Can you use `facet_wrap` to separate out the map into
different time periods? Here’s a snippet to get you started:

``` r
k13_data <- mutate(k13_data, 
                   binned_year = cut(year, 
                                     breaks = c(2013, 2016, 2019, 2022, 2024), 
                                     include.lowest = TRUE))
```
