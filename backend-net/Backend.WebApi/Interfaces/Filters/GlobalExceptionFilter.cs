namespace Backend.WebApi.Interfaces.Filters;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Backend.WebApi.Interfaces.Envelope;


public class GlobalExceptionFilter : IExceptionFilter
{
    private readonly ILogger<GlobalExceptionFilter> logger;
    public GlobalExceptionFilter(ILogger<GlobalExceptionFilter> logger) => this.logger = logger;

    public void OnException(ExceptionContext context)
    {
        logger.LogError(context.Exception, "Unhandled exception");

        var envelope = new ApiEnvelope(
            status: "error",
            code: 500,
            message: "Error interno del servidor",
            result: new { detail = "Ocurrio un error inesperado" }
        );

        context.Result = new ObjectResult(envelope) { StatusCode = 500 };
        context.ExceptionHandled = true;
    }
}
