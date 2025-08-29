using Microsoft.EntityFrameworkCore;

public static class DepartmentController
{
  public static void DepartmentRoutesApp(this WebApplication app)
  {
    var routeDepartment = app.MapGroup("department");

    routeDepartment.MapGet("", async (AppDbContext context) =>
    {
      var departments = await context.Department
          .Include(d => d.Employees)
          .ToListAsync();
      if (departments == null || departments.Count == 0)
      {
        return Results.NotFound(new { message = "No departments found!" });
      }
      return Results.Ok(departments);
    });

    routeDepartment.MapGet("/{id}", async (int id, AppDbContext context) =>
    {
      var department = await context.Department.FindAsync(id);
      if (department == null)
      {
        return Results.NotFound(new { message = "Department not found!" });
      }
      return Results.Ok(department);
    });

    routeDepartment.MapPost("", async (Department department, AppDbContext context) =>
    {
      context.Department.Add(department);
      await context.SaveChangesAsync();
      return Results.Created($"/department/{department.DepartmentId}", department);
    });

    routeDepartment.MapPatch("/{id}", async (int id, Department updated, AppDbContext context) =>
    {
      var department = await context.Department.FindAsync(id);
      if (department == null)
      {
        return Results.NotFound(new { message = "Department not found!" });
      }
      department.DepartmentName = updated.DepartmentName;
      department.DepartmentAcronym = updated.DepartmentAcronym;
      await context.SaveChangesAsync();
      return Results.Ok(department);
    });

    routeDepartment.MapDelete("/{id}", async (int id, AppDbContext context) =>
    {
      var department = await context.Department.FindAsync(id);
      if (department == null)
      {
        return Results.NotFound(new { message = "Department not found!" });
      }
      context.Department.Remove(department);
      await context.SaveChangesAsync();
      return Results.NoContent();
    });
  }
}