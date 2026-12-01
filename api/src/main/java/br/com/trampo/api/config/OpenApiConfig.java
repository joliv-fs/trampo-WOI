package br.com.trampo.api.config;

import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;

/**
 * Metadados da documentação Swagger/OpenAPI (título, versão e limitações
 * conhecidas).
 */
@Configuration
@OpenAPIDefinition(info = @Info(title = "API Trampô", version = "1.0", description = """
                Vitrine de anúncios para profissionais autônomos de reparos residenciais.

                **Limitação conhecida:** as rotas de /gestao/** ainda não têm autenticação."""))

public class OpenApiConfig {

}
