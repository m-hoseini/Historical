# Historical Historical Iran in Figures 

Choose a topic and click the dataset title to browse its tables. In **Data catalog**, switch to **Values** to search across both books in English or Persian. Click a dataset name in those results to highlight the precise entry. Use **Data notes** to check units, transcription decisions and differences between sources.

## Working with the data

The atlas covers selected tables and price lists. The [full CSV](Iran-data.csv) is UTF-8 with one row per cell. To reproduce the catalog count of 4,129 observations, select rows where `row_type` is `item` and `value` is present. The full file also preserves 89 separately listed totals and 161 blanks. Blanks represent unavailable or inapplicable entries. A dataset’s CSV includes these cells, while the catalog download contains only matching observations.

Each row carries its book, printed page or page range and the corresponding starting PDF page. Check the source for important comparisons. Amounts use the stated units and calendars. Code matches are approximate. Mixed categories may be uncoded. Coordinates locate cities, representative points for areas or the start of a route. The destination column gives its other endpoint. Map boundaries are modern.

To rebuild after editing the JSON under `data/`, the site files or the bundled assets, run `python -X utf8 build.py` with Python 3.9 or later. This regenerates both `index.html` and `Iran-data.csv` using the standard library.

