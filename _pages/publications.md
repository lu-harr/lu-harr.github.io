---
permalink: /publications/
title: Publications
toc: true
gallery:
  - url: /assets/images/ndmrs_poster_2026.jpeg
    image_path: /assets/images/ndmrs_poster_2026.jpeg
    alt: "Scientific poster"
    title: "NDM 2026: Kelch 13 & ACT partner drug markers in Africa"
  - url: /assets/images/mim_poster_2023.jpeg
    image_path: /assets/images/mim_poster_2023.jpeg
    alt: "Scientific poster"
    title: "Malaria in Melbourne 2023: Multi-objective decision framework"
  - url: /assets/images/smb_poster_2022.jpeg
    image_path: /assets/images/smb_poster_2022.jpeg
    alt: "Scientific poster"
    title: "ECMTB 2022: Multi-criteria decision framework"
publication_links:
  "10.64898/2026.03.03.26347488":
    - label: Companion Shiny app
      url: https://iddo-marcse-models.share.connect.posit.cloud
  "10.1371/journal.pgph.0004717":
    - label: Companion Shiny app
      url: https://iddo.shinyapps.io/pf_drug_resistance/
  "10.1098/rsos.230641":
    - label: Companion Shiny app
      url: http://lucyharrison.shinyapps.io/pk_multicrit_shiny/
  "10.1371/journal.pntd.0011570":
    - label: Companion Shiny app
      url: https://019f600f-482a-3ea7-f415-6f5bcf66d6ce.share.connect.posit.cloud/
---

<style>
  .highlights-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
    margin: 1.5rem 0 2rem;
  }

  .highlight-card {
    position: relative;
    display: block;
    overflow: hidden;
    border-radius: 0.35rem;
    background: rgba(255, 255, 255, 0.04);
  }

  .highlight-card img {
    display: block;
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    transition: transform 180ms ease;
  }

  .highlight-card::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(10, 10, 10, 0.96), rgba(10, 10, 10, 0.28) 60%);
    opacity: 0;
    transition: opacity 180ms ease;
  }

  .highlight-card__meta {
    position: absolute;
    inset: auto 0 0 0;
    z-index: 1;
    padding: 1.55rem 0.9rem 0.15rem;
    color: #fff;
    opacity: 0;
    transition: opacity 180ms ease;
  }

  .highlight-card__title {
    margin: 0 0 0.35rem;
    font-size: 0.68rem;
    line-height: 1.3;
  }

  .highlight-card__subtitle {
    margin: 0;
    font-size: 0.68rem;
    opacity: 0.9;
  }

  @media (hover: none), (pointer: coarse) {
    .highlight-card::after,
    .highlight-card__meta {
      opacity: 1;
    }

    .highlight-card img {
      transform: none;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .highlight-card:hover img,
    .highlight-card:focus-visible img {
      transform: scale(1.03);
    }

    .highlight-card:hover::after,
    .highlight-card:focus-visible::after,
    .highlight-card:hover .highlight-card__meta,
    .highlight-card:focus-visible .highlight-card__meta {
      opacity: 1;
    }
  }

  @media (max-width: 720px) {
    .highlights-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.35rem;
    }

    .highlight-card__title {
      display: -webkit-box;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 4;
      font-size: 0.58rem;
      line-height: 1.15;
    }

    .highlight-card__subtitle {
      font-size: 0.52rem;
    }

    .highlight-card__meta {
      padding: 0.55rem 0.4rem 0.3rem;
    }
  }
</style>

## Highlights

<div class="highlights-grid">
  <a class="highlight-card" href="https://doi.org/10.64898/2026.03.03.26347488">
    <img src="/assets/images/policy_k13_thumbnail.jpg" alt="Thumbnail for artemisinin resistance preprint" width="600" height="600" loading="lazy" decoding="async">
    <div class="highlight-card__meta">
      <h3 class="highlight-card__title">Estimating the changing prevalence of molecular markers of artemisinin partial resistance in <i>Plasmodium falciparum</i> malaria in Sub-Saharan Africa</h3>
      <h3 class="highlight-card__subtitle"><i>MedRxiv</i></h3>
    </div>
  </a>

  <a class="highlight-card" href="https://doi.org/10.1098/rsos.230641">
    <img src="/assets/images/2024multicriteria_thumbnail.png" alt="Thumbnail for multi-criteria surveillance paper" width="600" height="600" loading="lazy" decoding="async">
    <div class="highlight-card__meta">
      <h3 class="highlight-card__title">A multi-criteria framework for disease surveillance site selection: case study for <i>Plasmodium knowlesi</i> malaria in Indonesia</h3>
      <h3 class="highlight-card__subtitle"><i>Royal Society Open Science</i></h3>
    </div>
  </a>

  <a class="highlight-card" href="https://doi.org/10.1371/journal.pntd.0014127">
    <img src="/assets/images/jev_birds_vectors_thumbnail.jpg" alt="Thumbnail for Japanese encephalitis habitat suitability paper" width="600" height="600" loading="lazy" decoding="async">
    <div class="highlight-card__meta">
      <h3 class="highlight-card__title">A time-varying geospatial model of habitat suitability for Japanese encephalitis virus vectors and vertebrate hosts in Australia</h3>
      <h3 class="highlight-card__subtitle"><i>PLOS Neglected Tropical Diseases</i></h3>
    </div>
  </a>
</div>

## First-author publications

{% assign publications = site.data.orcid_works %}
{% assign sorted_publications = publications | sort: "sort_date" | reverse %}
<ul>
{% for work in sorted_publications %}
  {% assign normalized_doi = work.doi | downcase | strip | remove: "https://doi.org/" | remove: "http://doi.org/" | remove: "doi:" | remove_last: "." %}
  {% assign normalized_title = work.title | downcase %}
  {% assign gupta_equal_contribution_paper = false %}
  {% if normalized_doi == "10.1371/journal.pgph.0004717" or normalized_title contains "model-based geospatial surveillance system for antimalarial drug resistance" %}
    {% assign gupta_equal_contribution_paper = true %}
  {% endif %}
  {% assign show_as_first_author = work.first_author %}
  {% if gupta_equal_contribution_paper %}{% assign show_as_first_author = true %}{% endif %}
  {% if show_as_first_author %}{% include orcid_publication_item.html work=work %}{% endif %}
{% endfor %}
</ul>

\* Contributed equally

## Other publications

<ul>
{% for work in sorted_publications %}
  {% assign normalized_doi = work.doi | downcase | strip | remove: "https://doi.org/" | remove: "http://doi.org/" | remove: "doi:" | remove_last: "." %}
  {% assign normalized_title = work.title | downcase %}
  {% assign gupta_equal_contribution_paper = false %}
  {% if normalized_doi == "10.1371/journal.pgph.0004717" or normalized_title contains "model-based geospatial surveillance system for antimalarial drug resistance" %}
    {% assign gupta_equal_contribution_paper = true %}
  {% endif %}
  {% assign show_as_first_author = work.first_author %}
  {% if gupta_equal_contribution_paper %}{% assign show_as_first_author = true %}{% endif %}
  {% unless show_as_first_author %}{% include orcid_publication_item.html work=work %}{% endunless %}
{% endfor %}
</ul>

## Poster library

{% include gallery %}

## Reports to Government

- *Mapping Japanese encephalitis infection risk in Australia to inform public health response*\* (2022)  \
  **Lucinda E. Harrison**, David H. Duncan, Jennifer A. Flegg, David J. Price, 
  James M. McCaw, Nick Golding and Freya M. Shearer. Report to Australian 
  Goverment Department of Health and Aged Care.
  
- *Mapping Japanese encephalitis infection risk in Australia*\* (2023)  \
  David H. Duncan, **Lucinda E. Harrison**, Domenic P. J. Germano, Jennifer
  A. Flegg, David J. Price, James M. McCaw, Nick Golding, Freya M. Shearer.
  Report to Australian Government Department of Health and Aged Care.

\* Not published in the public domain

## Research in policy

- <a href="https://www.cdc.gov.au/sites/default/files/2025-12/joint-national-japanese-encephalitis-virus-outbreak-response-plan_0.pdf">*Joint National Japanese Encephalitis Virus Outbreak Response Plan*</a> (2023), Australian Government Department of Health and Aged Care and Australian Government
Department of Agriculture, Fisheries, and Forestry

- <a href="https://static1.squarespace.com/static/642d71cc1411cb48f2f48ecc/t/6af6b5fbf27bb1544f40fefb/1794553339789/SADC_AMDR_IR_Strategy_2026-2030_Final_12_Nov2026.pdf">*SADC Integrated Regional Strategy on Antimalarial Drug Resistance and Malaria Vector Insecticide Resistance (2026–2030)*</a> (2026), Southern African Development Community

## Thesis

<a href="https://hdl.handle.net/11343/355997">*Informing public health decisions with geospatial models of vector-borne disease risk*</a> (2024)  
(Currently under embargo)
      
## Manuscripts in prep.
  
- *Using geospatial models to select primary healthcare centres for surveillance of <i>Plasmodium knowlesi</i> malaria* (LH first author)  \
Disease surveillance produces critical information on disease prevalence, incidence and clinical outcomes, however it is limited by available resources and should be carefully planned. The spatial distribution of risk of <i>Plasmodium knowlesi</i> malaria in north-western Indonesia is not well understood. However, numerous studies have linked disease risk to environments where humans, macaque hosts and mosquito vectors interact, on the forest fringe and in croplands and plantations. We present a flexible framework for the selection of primary healthcare centres for targeted disease surveillance, applied to the surveillance of <i>P. knowlesi</i> malaria in north-western Indonesia. We consider several definitions of healthcare centre catchment area, and explore a number of possible objectives for disease surveillance, incorporating the outputs of a geospatial model of disease risk. These objectives can be optimised for individual sites or complete surveillance designs, and can be optimised independently or simultaneously, in a multi-objective decision problem.  \
With Jennifer Flegg, Freya Shearer, David Price, Matthew Grigg, Inke Lubis, Rintis Noviyanti and others.
  
- *Appraisal and iterative selection of sites for surveillance of Japanese encephalitis virus in mosquitoes* (LH first author)  \
A framework for the iterative identification of candidate optimal designs for 
Japanese encephalitis virus in mosquitoes, drawing on the outputs described in 
reports to government.  \
With Freya Shearer, Jennifer Flegg, David Price, David Duncan, Nick Golding and others.
  
- *Gender representation at mathematics conferences in Australia: all a matter of perception?*  \
We all seek to improve gender representation in mathematics academia, but do we all share the same understanding of the current state of affairs? Are there biases unique to each of us that change our individual perception of gender representation? Anecdotal evidence suggests gender and age shape an individual's perception of gender representation and therefore their commitment to the advancement of gender equality, however a quantitative dataset for the Australian mathematics community does not exist. With the support of local mathematics and statistics societies, we aim to evaluate the current state of gender representation at mathematics and statistics conferences.  \
With Adriana Zanca, Isobel Abell, Punya Alahakoon, Jennifer Flegg and others.
