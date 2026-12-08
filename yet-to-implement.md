# List of features to be implemented.
    - this is to track features that were decided to immplement so they would not be missed.
## Initial plan
    primary objectives:
    - allow user to search TV shows.
    - retrieve related results and show related information using an appropriate design.
            - what information is required in the display layout is not explicitly mentioned. Therefore,       
                - name,
                - poster image/s,
                - rating,
                - genre,
                - summary
                - premiered
                - status
                - runtime
                - network.name(available on)
                - actors (using id) -> cast->usetheir id->fetch and use actor modal
                are decided to be in the primary design.

    secondary objectives:
        - add the functionality to search artists.
        - add more information to the display layout.
        - search suggestions
        - sorting by name/rating
        - filter by (genre, etc)
        - pagination
## Remaining list
    - Results text over search results.
        - displaying "results for: search term".
        - displaying "no results found" for empty results.
    - Large text showing the selected toggle option above search-box.(for desktop view).
    - add logo  #
    - fix navigation buttons and create a page for full show/people catalog with pagination.
    - fix footer and add more options.
    - focus the screen on search results.
    - design Modal and fetch show results there.    #
    - fix the name and airdate section stretching the card vertically.  |
    - stretch the search box a little when resizing.
    - resize the card for small screens so more than one show result will be shown per a row in display section.    |
    - scroll up button to move up to search box and remove display scroll/overflow-y.
    - remove searchbox border-highlight.
    - pseudo-classes to highlight buttons of nav. |
    - implement fetch error handling.
    - add a gray bg text to search box.
    - add fallbacks when images do not load.
        - hero image
        - search icon
    - change scroll bar colors and check if it can be omitted from page width calculation.  #
    - try to implement a modal loop between shows->cast->cast's shows.
    - credit TVmaze. |
    - add error handling for every possible reqested details.
    - sorting search results by rating, alphabatical order seems possible and could be implemented.
        - filtering cards by genre doesnt seem viable with tvmaze api.
        - max number of cards displayed are 10 and filtering them by genre seems like a waste.
        - However in card gen, genre list could be displayed in a clickable way which would either heighlight or hide the non relavent cards.
        - cards can be passed the genre array via classList.add but should be careful with empty string and space handling(spaces should be converted to - and empty strings should be filtered by .fliter array method).
        - items in genre seem to have hypens in place of spaces and it was discovered some of them have empty lists, i.e when passing them as classes and if tried to filter/highlight cards according to genre, the genre-less cards will not have any link.
        - as a solution, inplace of empty genre list, a class name called uncategorized could be passed.
    - use @container rule except @media query to alter modal-flex nature if time permits.
    - program the close button of modal and check if it is possible to add data cleaning for the close button or dismiss event of clicking outside.
    - try adding chain operater for every object access necessary.
    - while loop for genre listing could potentially be paired with the demoCard.dataset.genre if applied.
    - add styles for genreBox pill and in-modal classes.    #
    - make the search focus on first search result row.
    - add episode count.
    - add backdrops to dialog modals.
    - change pillbox border color if time permits.
    - fix footer section.
    - add search button color if possible.
    - change login/register font.

## Priority list 
    - complete footer. #
    - program the close button of modal and check if it is possible to add data cleaning for the close button or dismiss event of clicking outside. #
    - Results text over search results.
        - displaying "results for: search term".
        - displaying "no results found" for empty results. #
    - focus the screen on search results. #
    - focus the screen on imagebox of dialogs. #
    - remove searchbox border-highlight. #
    - add backdrops to dialog modals. #
    - implement fetch error handling. #
    - fix details dialog stretching issue in tablet interfaces. #
    - add dialog boxes for about and contact in footer. #
    - add searchbox stretch with flex.*done using vw. # 
    - add more padding for details in dialogs.
    

    - add tab logo.
    - add fallbacks when images do not load.
        - hero image
        - search icon
    - add episode count.
    - scroll up button to move up to search box and remove display scroll/overflow-y.
    - add error handling for every possible reqested details.
    - try adding chain operater for every object access necessary.
    - use @container rule except @media query to alter modal-flex nature.
    - organize element/element-sanitizing to a seperate block in each dialogfunction.

    
<del>
    - fix issue where old animes showing now in air date status in cards. (most likely false null returned by api's database for ending date.)
</del>
<del>
    - add logo
    - design Modal and fetch show results there.
    - change scroll bar colors and check if it can be omitted from page width calculation.
    - add styles for genreBox pill and in-modal classes. 
    - complete footer.
    - program the close button of modal and check if it is possible to add data cleaning for the close button or dismiss event of clicking outside.
    - Results text over search results.
        - displaying "results for: search term".
        - displaying "no results found" for empty results.
    - focus the screen on search results.
    - remove searchbox border-highlight.
    - add backdrops to dialog modals.
    - fetch error handling.
    - fix details dialog stretching issue in tablet interfaces.
    - focus the screen on imagebox of dialogs.
    - add dialog boxes for about and contact in footer.
    - add searchbox stretch with flex.*done using vw.
</del>