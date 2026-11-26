package tg.agbalepedogan.site.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import tg.agbalepedogan.site.model.SchoolEvent;

public interface SchoolEventRepository extends JpaRepository<SchoolEvent, Long> {
    List<SchoolEvent> findAllByOrderByEventDateAsc();
}
