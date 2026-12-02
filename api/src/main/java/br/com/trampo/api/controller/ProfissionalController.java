package br.com.trampo.api.controller;

import org.springdoc.core.annotations.ParameterObject;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.trampo.api.dto.ErroResponseDTO;
import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalPublicResponseDTO;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.service.ProfissionalService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints públicos da vitrine: cadastro e consulta de anúncios ativos.
 * Não expõe dados privados (ver {@link ProfissionalPublicResponseDTO}).
 */
@Tag(name = "Profissionais (público)", description = "Vitrine: consulta de anúncios ativos e cadastro de novos profissionais")
@RestController
@RequestMapping("/profissionais")
@RequiredArgsConstructor
public class ProfissionalController {

    private final ProfissionalService service;

    @Operation(summary = "Cadastra um profissional", description = "Cria o anúncio, já ativo. O contato deve ter só dígitos (DDD + número).")
    @ApiResponse(responseCode = "201", description = "Profissional cadastrado", content = @Content(schema = @Schema(implementation = ProfissionalResponseDTO.class)))
    @ApiResponse(responseCode = "400", description = "Campos inválidos", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @ApiResponse(responseCode = "409", description = "Nome profissional já está em uso", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @PostMapping
    public ResponseEntity<ProfissionalResponseDTO> cadastrarProfissional(
            @Valid @RequestBody ProfissionalRequestDTO request) {

        return ResponseEntity.status(HttpStatus.CREATED).body(service.cadastrarProfissional(request));
    }

    @Operation(summary = "Lista profissionais ativos", description = "Filtros opcionais e combináveis; resultado paginado. "
            + "Campos aceitos em sort: id, nomeExibicao, nomeExibicaoBusca, especialidade, disponibilidade.")
    @ApiResponse(responseCode = "400", description = "Valor de enum, página ou ordenação inválidos", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @GetMapping
    public ResponseEntity<PageResponse<ProfissionalPublicResponseDTO>> listarProfissionais(
            @Parameter(description = "Parte do nome profissional (ignora acento e maiúsculas)", example = "joao") @RequestParam(required = false) String nomeExibicao,
            @RequestParam(required = false) Especialidade especialidade,
            @RequestParam(required = false) Disponibilidade disponibilidade,
            // Valores padrão: 9 itens por página, ordem alfabética sem acento
            // (nomeExibicaoBusca)
            @ParameterObject @PageableDefault(size = 9, sort = "nomeExibicaoBusca", direction = Sort.Direction.ASC) Pageable pageable) {

        return ResponseEntity.ok(service.listarProfissionais(nomeExibicao, especialidade,
                disponibilidade, pageable));
    }

    @Operation(summary = "Busca um profissional pelo ID", description = "Anúncios pausados respondem 404, como se não existissem.")
    @ApiResponse(responseCode = "404", description = "Profissional não encontrado ou anúncio pausado", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @GetMapping("/{id}")
    public ResponseEntity<ProfissionalPublicResponseDTO> buscarPorId(
            @Parameter(description = "ID do profissional", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

}