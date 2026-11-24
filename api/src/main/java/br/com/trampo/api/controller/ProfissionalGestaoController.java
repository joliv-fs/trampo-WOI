package br.com.trampo.api.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.service.ProfissionalService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/gestao/profissionais")
@RequiredArgsConstructor
public class ProfissionalGestaoController {

    private final ProfissionalService service;

    @GetMapping
    public ResponseEntity<PageResponse<ProfissionalResponseDTO>> listarParaGestao(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) String nomeExibicao,
            @RequestParam(required = false) Especialidade especialidade,
            @RequestParam(required = false) Disponibilidade disponibilidade,
            @PageableDefault(size = 9, sort = "nomeExibicao", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity
                .ok(service.listarProfissionais(nome, nomeExibicao, especialidade, disponibilidade, true, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfissionalResponseDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(service.buscarPorId(id, true));
    }

}
