from .models import Answer, Case

REFUSAL = "não encontrei"


def cites_source(case: Case, answer: Answer) -> bool:
    """A resposta cita a fonte esperada? Sem fonte esperada, passa."""
    raise NotImplementedError("Escreva esta parte")


def has_required_terms(case: Case, answer: Answer) -> bool:
    """Contém todos os termos obrigatórios? Ignora maiúsculas; 15 não casa com 150."""
    raise NotImplementedError("Escreva esta parte")


def refuses_when_needed(case: Case, answer: Answer) -> bool:
    """Recusa quando deve e **só** quando deve. Recusar é dizer REFUSAL sem citar fonte."""
    raise NotImplementedError("Escreva esta parte")


CRITERIA = {"fonte": cites_source, "conteudo": has_required_terms, "recusa": refuses_when_needed}
