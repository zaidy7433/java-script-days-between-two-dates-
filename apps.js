var start = prompt("Enter Start Date (YYYY-MM-DD):");

var end = prompt("Enter End Date (YYYY-MM-DD):");

var startDate = new Date(start);

var endDate = new Date(end);

if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {

    alert("Invalid Date!");

} else {

    var difference = Math.abs(
        endDate.getTime() - startDate.getTime()
    );

    var totalDays = Math.floor(difference / 86400000);

    var weeks = Math.floor(totalDays / 7);

    var days = totalDays % 7;

    alert(
        "Total: " + totalDays + " Days\n" +
        weeks + " Weeks, " + days + " Days"
    );

}