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
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.trampo.api.dto.ErroResponseDTO;
import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.service.ProfissionalService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

/**
 * Endpoints administrativos: editar, pausar e excluir anúncios, com acesso aos
 * dados privados. Alternativa para simular autenticação (não implementada
 * atualmente).
 */
@Tag(name = "Gestão (administrativo)", description = "Edição, pausa e exclusão de anúncios, com acesso aos dados privados. "
        + "ATENÇÃO: ainda sem autenticação.")
@RestController
@RequestMapping("/gestao/profissionais")
@RequiredArgsConstructor
public class ProfissionalGestaoController {

    private final ProfissionalService service;

    @Operation(summary = "Atualiza todos os dados do profissional")
    @ApiResponse(responseCode = "400", description = "Campos inválidos", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @ApiResponse(responseCode = "404", description = "Profissional não encontrado", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @ApiResponse(responseCode = "409", description = "Nome profissional já está em uso", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @PutMapping("/{id}")
    public ResponseEntity<ProfissionalResponseDTO> atualizarProfissional(
            @Parameter(description = "ID do profissional", example = "1") @PathVariable Long id,
            @Valid @RequestBody ProfissionalRequestDTO request) {
        return ResponseEntity.ok(service.atualizarProfissional(id, request));
    }

    @Operation(summary = "Exclui um profissional")
    @ApiResponse(responseCode = "204", description = "Profissional excluído")
    @ApiResponse(responseCode = "404", description = "Profissional não encontrado", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarProfissional(
            @Parameter(description = "ID do profissional", example = "1") @PathVariable Long id) {
        service.deletarProfissional(id);

        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Altera só a disponibilidade")
    @ApiResponse(responseCode = "204", description = "Disponibilidade alterada")
    @ApiResponse(responseCode = "400", description = "Valor de disponibilidade inválido ou ausente", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @ApiResponse(responseCode = "404", description = "Profissional não encontrado", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    // PATCH em vez de PUT: altera apenas um campo, sem reenviar o cadastro inteiro
    @PatchMapping("/{id}/disponibilidade")
    public ResponseEntity<Void> alterarDisponibilidade(
            @Parameter(description = "ID do profissional", example = "1") @PathVariable Long id,
            @RequestParam Disponibilidade novaDisponibilidade) {
        service.alterarDisponibilidade(id, novaDisponibilidade);

        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Pausa ou reativa o anúncio", description = "false = anúncio pausado (some da vitrine); true = visível.")
    @ApiResponse(responseCode = "204", description = "Anúncio atualizado")
    @ApiResponse(responseCode = "400", description = "Valor inválido ou ausente", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @ApiResponse(responseCode = "404", description = "Profissional não encontrado", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @PatchMapping("/{id}/anuncio-ativo")
    public ResponseEntity<Void> alterarAnuncioAtivo(
            @Parameter(description = "ID do profissional", example = "1") @PathVariable Long id,
            @RequestParam boolean anuncioAtivo) {
        service.alterarAnuncioAtivo(id, anuncioAtivo);

        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Lista todos os profissionais, inclusive pausados", description = "Filtros opcionais e combináveis; resultado paginado. "
            + "Campos aceitos em sort: id, nomeExibicao, nomeExibicaoBusca, especialidade, disponibilidade.")
    @ApiResponse(responseCode = "400", description = "Valor de enum, página ou ordenação inválidos", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @GetMapping
    public ResponseEntity<PageResponse<ProfissionalResponseDTO>> listarParaGestao(
            @Parameter(description = "Parte do nome completo (ignora acento e maiúsculas)", example = "silva") @RequestParam(required = false) String nome,
            @Parameter(description = "Parte do nome profissional (ignora acento e maiúsculas)", example = "joao") @RequestParam(required = false) String nomeExibicao,
            @RequestParam(required = false) Especialidade especialidade,
            @RequestParam(required = false) Disponibilidade disponibilidade,
            // Diferente da vitrine, aqui a ordenação padrão é por nomeExibicao e a listagem
            // inclui anúncios pausados
            @ParameterObject @PageableDefault(size = 9, sort = "nomeExibicao", direction = Sort.Direction.ASC) Pageable pageable) {
        return ResponseEntity
                .ok(service.listarGestao(nome, nomeExibicao, especialidade, disponibilidade, pageable));
    }

    @Operation(summary = "Busca qualquer profissional pelo ID", description = "Inclui anúncios pausados e os dados privados.")
    @ApiResponse(responseCode = "404", description = "Profissional não encontrado", content = @Content(schema = @Schema(implementation = ErroResponseDTO.class)))
    @GetMapping("/{id}")
    public ResponseEntity<ProfissionalResponseDTO> buscarPorIdParaGestao(
            @Parameter(description = "ID do profissional", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(service.buscarPorIdGestao(id));
    }

}