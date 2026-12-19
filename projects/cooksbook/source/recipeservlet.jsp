<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="Cooksbook.css">
<title>Cooksbook | Recipe</title>
</head>
<body>

	<%
		String username = request.getParameter("username");
	%>

	<div class='center'>
		<div class='card'>
	
		<h2>Share your recipe:</h2>
		<br>
	
		<form name='Recipe' action='recipe' method='post'>
			<input type='hidden' name='username' value='<%=username%>'></input>
			<input type='text' name='name' placeholder='recipe name' maxlength='100' autofocus required></input>
			<br>
			<input type='text' name='description' placeholder='brief description' maxlength='500' required></input>
			<br>
			<input type='text' name='instructions' placeholder='instructions' maxlength='8000' required></input>
			<br>
			<input type='number' name='duration' placeholder='cook time' required></input>
			<select name="durationtype" id="durationtype">
  				<option value="seconds">seconds</option>
  				<option value="minutes">minutes</option>
  				<option value="hours">hours</option>
			</select>
			<br><br>
			<input type='submit' value='submit'></input>
		</form>
	
		</div>
	</div>

</body>
</html>