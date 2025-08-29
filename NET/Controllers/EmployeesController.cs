using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ProjEvo.Controllers
{
  using Microsoft.AspNetCore.Mvc;
  using Microsoft.EntityFrameworkCore;

  public static class EmployeesRoutes
  {
    public static void EmployeesRoutesApp(this WebApplication app)
    {
      var routeEmployee = app.MapGroup("employee");

      routeEmployee.MapGet("", async (AppDbContext context) =>
      {
        var employee = await context.Employee.ToListAsync();
        var department = await context.Department.ToListAsync();
        if (employee == null || employee.Count == 0 && department == null || department.Count == 0)
        {
          return Results.NotFound(new { message = "Data not found!" });
        }
        return Results.Ok(employee);
      });

      routeEmployee.MapPost("/find", async ([FromBody] Employee request, AppDbContext context) =>
      {
        var employees = await context.Employee
            .Where(e => e.EmployeeName.Contains(request.EmployeeName) && e.DepartmentId == request.DepartmentId)
            .ToListAsync();

        if (employees == null || employees.Count == 0)
        {
          return Results.NotFound(new { message = "Employee not found!" });
        }
        return Results.Ok(employees);
      });

      routeEmployee.MapGet("/{id}", async (Guid id, AppDbContext context) =>
      {
        var employee = await context.Employee.FindAsync(id);
        if (employee == null)
        {
          return Results.NotFound(new { message = "Employee not found!" });
        }
        return Results.Ok(employee);
      });

      routeEmployee.MapGet("/by-department/{departmentId}", async (int departmentId, AppDbContext context) =>
      {
        var employees = await context.Employee
            .Where(e => e.DepartmentId == departmentId)
            .ToListAsync();

        if (employees == null || employees.Count == 0)
        {
          return Results.NotFound(new { message = "No employees found for this department!" });
        }
        return Results.Ok(employees);
      });

      routeEmployee.MapPost("", async (Employee request, AppDbContext context) =>
      {
        var employeeAlreadyExists = await context.Employee.AnyAsync(employee => employee.EmployeeDoc == request.EmployeeDoc);

        if (employeeAlreadyExists)
        {
          return Results.Conflict(new { message = "Employee already exists!" });
        }

        // byte[]? employeePicBytes = null;
        // if (!string.IsNullOrEmpty(request.EmployeePic))
        // {
        //   try
        //   {
        //     employeePicBytes = Convert.FromBase64String(request.EmployeePic);
        //   }
        //   catch (FormatException)
        //   {
        //     return Results.BadRequest(new { message = "Invalid Base64 string for EmployeePic." });
        //   }
        // }

        var newEmployee = new Employee(
          request.EmployeeName,
          null, // employeePicBytes
          request.EmployeeDoc,
          request.DepartmentId
        );

        await context.Employee.AddAsync(newEmployee);
        await context.SaveChangesAsync();
        return Results.Ok(new { message = "Employee create was successfully!" });
      });

      routeEmployee.MapDelete("/{id}", async (Guid id, AppDbContext context) =>
      {
        var employee = await context.Employee.FindAsync(id);
        if (employee == null)
        {
          return Results.NotFound(new { message = "Employee not found!" });
        }
        context.Employee.Remove(employee);
        await context.SaveChangesAsync();
        return Results.Ok(new { message = "Employee removed was sucessfully!" });
      });

      routeEmployee.MapPatch("/{id}", async (UpdateEmployeeRequest request, Guid id, AppDbContext context) =>
      {
        var employee = await context.Employee.SingleOrDefaultAsync(
        e => e.EmployeeId == id
    );

        if (employee == null)
        {
          return Results.NotFound(new { message = "Employee not found on database!" });
        }

        // byte[]? employeePicBytes = null;
        // if (!string.IsNullOrEmpty(request.EmployeePic))
        // {
        //   try
        //   {
        //     employeePicBytes = Convert.FromBase64String(request.EmployeePic);
        //   }
        //   catch (FormatException)
        //   {
        //     return Results.BadRequest(new { message = "Invalid Base64 string for EmployeePic." });
        //   }
        // }

        employee.EmployeeUpdate(
        request.EmployeeName,
        null, // employeePicBytes
        request.DepartmentId
    );

        await context.SaveChangesAsync();
        return Results.Ok(new { message = "Employee update was successfully!" });
      });

    }

  }
}