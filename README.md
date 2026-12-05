# App Name

TripBudget is a mobile app that helps users plan their travel expenses
before a trip. Users can set a budget, enter estimated costs, and check how much money
they have left or how much they are over budget.

# Features Highlight

- Set, edit, and clear the trip budget. (Users can change their budget from Home or clear
it while keeping their planned expenses.)
- Add, edit, and delete expenses. (Users enter an expense name, estimated cost, and category. 
The app uses a Picker to select Transport, Stay, Food, or Activities. React Navigation 
passes expense details to the Edit screen so the form is already filled in.)
- View expenses and the budget summary (A SectionList groups expenses by category. The app adds 
the estimated costs and subtracts the total from the budget. The Home card shows the balance,
and the View Summary button opens an alert with the trip budget, total planned expenses, and
the amount left or over budget.)
- Combine matching expenses. (The app compares names without case differences, so flight and 
Flight match. It combines matching expenses in the same category. For a match in another category,
users can choose Combine or Keep Separate.)
- Save data on the device. (AsyncStorage keeps the budget and expenses after the app closes.
The app uses JSON.stringify() to save the expense list as text and JSON.parse() to turn it 
back into a list.)
- Keep the layout consistent. (A purple theme ties the screens together. StyleSheet defines
the colors and spacing, and Flexbox puts expense names and costs side by side.)

# ScreenShots of App

Screenshots home: <br> <img alt="home.png" height="600" src="home.png" width="300"/>
Screenshots budget: <br> <img height="600" src="budget.png" width="300"/>
Screenshots edit: <br> <img height="600" src="edit_delete.png" width="300"/>
Screenshots add: <br> <img height="600" src="add.png" width="300"/>

