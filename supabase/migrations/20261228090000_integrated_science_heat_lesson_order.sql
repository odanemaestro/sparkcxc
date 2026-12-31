-- Keep all five heat lessons between 2.4.10 (650) and 3.1.1 (660).
-- Both the study outline and the flattened next-lesson list use sort_order.
update public.spark_subject_topics as topic
set sort_order = corrected.new_position
from (values
  ('m2-t5-1-heat-transfer',    660, 651),
  ('m2-t5-2-thermostats',      670, 652),
  ('m2-t5-3-thermometers',     630, 653),
  ('m2-t5-4-body-temperature', 640, 654),
  ('m2-t5-5-ventilation',      650, 655)
) as corrected(topic_id, old_position, new_position)
where topic.subject_id = 'integrated-science'
  and topic.section_id = 'module-2-energy'
  and topic.topic_id = corrected.topic_id
  and topic.sort_order = corrected.old_position;
