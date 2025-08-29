using System.ComponentModel.DataAnnotations;

public class Department
{
  [Key]
  [Required]
  public int DepartmentId { get; set; }
  [Required]
  public string DepartmentName { get; set; }
  [Required]
  public string DepartmentAcronym { get; set; }
  public List<Employee>? Employees { get; set; } = new();
  public Department(string departmentName, string departmentAcronym)
  {
    DepartmentName = departmentName;
    DepartmentAcronym = departmentAcronym;
  }
}