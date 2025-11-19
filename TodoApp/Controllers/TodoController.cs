using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoApp.Data;
using TodoApp.Models;

namespace TodoApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TodoController : ControllerBase
    {
        private readonly TodoContext _context;

        public TodoController(TodoContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IEnumerable<TodoItem>>
            Get() => await _context.TodoItems.ToListAsync();


        [HttpPost]
        public async Task<ActionResult<TodoItem>> Post(TodoItem item)
        {
            _context.TodoItems.Add(item);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = item.Id }, item);
        }

    
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, TodoItem item)
        {
            if (id != item.Id) return BadRequest();
            _context.Entry(item).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var item = await _context.TodoItems.FindAsync(id);
            if (item == null) return NotFound();
            _context.TodoItems.Remove(item);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpGet("filter")]
        public async Task<IEnumerable<TodoItem>> GetByTitle([FromQuery] string title)
        {
            return await _context.TodoItems
                                 .Where(t => t.Title.Contains(title))
                                 .ToListAsync();
        }

        [HttpGet("completed")]
        public async Task<IEnumerable<TodoItem>> GetCompletedTodos()
        {
            return await _context.TodoItems
                                 .Where(t => t.IsCompleted == true)
                                 .ToListAsync();
        }

        [HttpGet("notcompleted")]
        public async Task<IEnumerable<TodoItem>> GetNotCompletedTodos()
        {
            return await _context.TodoItems
                                 .Where(t => t.IsCompleted == false)
                                 .ToListAsync();
        }

        [HttpGet("test")]
        public async Task<IEnumerable<TodoItem>> GetTestId(int testId)
        {
            return await _context.TodoItems
                                 .Where(t => t.Id > testId)
                                 .ToListAsync();
        }

        [HttpPatch("{id}/toggle")]
        public async Task<IActionResult> ToggleCompleted(int id)
        {
            var item = await _context.TodoItems.FindAsync(id);
            if (item == null) return NotFound();

            item.IsCompleted = !item.IsCompleted;
            await _context.SaveChangesAsync();
            return NoContent();
        }




    }
}