<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="stylesheet" href="Cooksbook.css">
<title>Cookbook | Welcome</title>
</head>
<body>

	<%

		String username = request.getParameter("username");	
		
		if (request.getAttribute("username") != null)
		{
			username = request.getAttribute("username").toString();	
		}
	
		if (username == null)
		{
			username = "Chef";
		}

		String options = "";
	
		if (username == "Chef")
		{
			options = "<a href='loginservlet.jsp'><button>Sign-In</button></a><a href='accountservlet.jsp'><button>Sign-Up</button></a>";
		}
		else
		{
			options = "<a href='recipeservlet.jsp'><button>share recipe</button></a><br><br><form name='view recipes' action='feed' method='post'><input type='submit' value='view recipes'></input></form><br><br><form name='admin' action='admin' method='post'><input type='submit' value='admin'></input></form>";
		}
	%>
	
	<div class='center'>
		<div class='card'>
			<h2>Welcome, <%=username%>!</h2>
			<br>
			<h4>Ready for recipes?</h4>
			<br>
		
			<%=options%>
		</div>
	</div>

</body>
</html>