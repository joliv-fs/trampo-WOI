package br.com.trampo.api.controller;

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

import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.service.ProfissionalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/gestao/profissionais")
@RequiredArgsConstructor
public class ProfissionalGestaoController {

    private final ProfissionalService service;

    @PutMapping("/{id}")
    public ResponseEntity<ProfissionalResponseDTO> atualizarProfissional(@PathVariable Long id,
            @Valid @RequestBody ProfissionalRequestDTO request) {
        return ResponseEntity.ok(service.atualizarProfissional(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarProfissional(@PathVariable Long id) {
        service.deletarProfissional(id);

        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/disponibilidade")
    public ResponseEntity<Void> alterarDisponibilidade(@PathVariable Long id,
            @RequestParam Disponibilidade novaDisponibilidade) {
        service.alterarDisponibilidade(id, novaDisponibilidade);

        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/anuncio-ativo")
    public ResponseEntity<Void> alterarAnuncioAtivo(@PathVariable Long id,
            @RequestParam boolean anuncioAtivo) {
        service.alterarAnuncioAtivo(id, anuncioAtivo);

        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<PageResponse<ProfissionalResponseDTO>> listarParaGestao(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) String nomeExibicao,
            @RequestParam(required = false) Especialidade especialidade,
            @RequestParam(required = false) Disponibilidade disponibilidade,
            @PageableDefault(size = 9, sort = "nomeExibicao", direction = Sort.Direction.ASC) Pageable pageable) {
        return ResponseEntity
                .ok(service.listarGestao(nome, nomeExibicao, especialidade, disponibilidade, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfissionalResponseDTO> buscarPorIdParaGestao(@PathVariable Long id) {
        return ResponseEntity.ok(service.buscarPorIdGestao(id));
    }

}
