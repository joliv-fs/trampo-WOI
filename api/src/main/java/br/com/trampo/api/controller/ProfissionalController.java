package br.com.trampo.api.controller;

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

import br.com.trampo.api.dto.PageResponse;
import br.com.trampo.api.dto.ProfissionalPublicResponseDTO;
import br.com.trampo.api.dto.ProfissionalRequestDTO;
import br.com.trampo.api.dto.ProfissionalResponseDTO;
import br.com.trampo.api.model.Disponibilidade;
import br.com.trampo.api.model.Especialidade;
import br.com.trampo.api.service.ProfissionalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/profissionais")
@RequiredArgsConstructor
public class ProfissionalController {

    private final ProfissionalService service;

    @PostMapping
    public ResponseEntity<ProfissionalResponseDTO> cadastrarProfissional(
            @Valid @RequestBody ProfissionalRequestDTO request) {

        return ResponseEntity.status(HttpStatus.CREATED).body(service.cadastrarProfissional(request));
    }

    @GetMapping
    public ResponseEntity<PageResponse<ProfissionalPublicResponseDTO>> listarProfissionais(
            @RequestParam(required = false) String nomeExibicao,
            @RequestParam(required = false) Especialidade especialidade,
            @RequestParam(required = false) Disponibilidade disponibilidade,
            @PageableDefault(size = 9, sort = "nomeExibicaoBusca", direction = Sort.Direction.ASC) Pageable pageable) {

        return ResponseEntity.ok(service.listarProfissionais(nomeExibicao, especialidade,
                disponibilidade, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProfissionalPublicResponseDTO> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(service.buscarPorId(id));
    }

}
