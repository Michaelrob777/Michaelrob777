<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="Cooksbook.css">
<title>Cooksbook | Ingredients</title>
</head>
<body>

	<div class='center'>
		<div class='card'>
	
			<h2>Share ingredients to this recipe:</h2>
			<br>
	
			<form name='Ingredients' action='ingredients' method='post'>
				<input type='text' name='name' placeholder='ingredient' maxlength='100' autofocus required></input>
				<br><br>
				<input type='submit' value='+'></input>
			</form>
			<br><br>
			<a href='recipeservlet.jsp'><button>share recipe</button></a>
			<br><br>
			<form name='view recipes' action='feed' method='post'>
				<input type='submit' value='view recipes'></input>
			</form>
			<br><br>
			<form name='admin' action='admin' method='post'>
				<input type='submit' value='admin'></input>
			</form>
	
		</div>
	
	</div>
	
</body>
</html>